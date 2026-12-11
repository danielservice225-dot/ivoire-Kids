import { createRemoteJWKSet, jwtVerify } from 'jose';
import { ensureSchema, getSql, createSession, setSessionCookie, methodNotAllowed } from '../../../lib/server/db.js';

const googleKeys = createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'));

function readCookie(req: any, name: string): string {
  return String(req.headers.cookie || '').split(';').map((v: string) => v.trim()).find((v: string) => v.startsWith(name + '='))?.slice(name.length + 1) || '';
}

function finish(res: any, message: string) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `ivoire_google_state=; HttpOnly; Path=/api/auth/google; SameSite=Lax; Max-Age=0${secure}`);
  return res.redirect(302, '/?authError=' + encodeURIComponent(message));
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') return methodNotAllowed(res, 'GET');
  const code = String(req.query?.code || '');
  const state = String(req.query?.state || '');
  const saved = readCookie(req, 'ivoire_google_state');
  const [savedState, consentFlag] = saved.split('.');
  if (!code || !state || !savedState || state !== savedState) return finish(res, 'La vérification Google a échoué. Réessaie.');

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri = process.env.GOOGLE_REDIRECT_URI;
  if (!clientId || !clientSecret || !redirectUri) return finish(res, 'La connexion Google n’est pas encore configurée.');

  try {
    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });
    if (!tokenResponse.ok) {
      const detail = await tokenResponse.text();
      console.error('Google token exchange rejected', tokenResponse.status, detail.slice(0, 500));
      return finish(res, 'Google n’a pas accepté la connexion. Vérifie la configuration OAuth.');
    }

    const tokenData = await tokenResponse.json() as { id_token?: string };
    if (!tokenData.id_token) return finish(res, 'Google n’a pas fourni de jeton d’identité.');
    const { payload } = await jwtVerify(tokenData.id_token, googleKeys, {
      issuer: ['https://accounts.google.com', 'accounts.google.com'],
      audience: clientId,
    });

    const googleSub = String(payload.sub || '');
    const email = String(payload.email || '').trim().toLowerCase();
    const emailVerified = payload.email_verified === true || payload.email_verified === 'true';
    const fullName = String(payload.name || email.split('@')[0] || 'Parent').slice(0, 100);
    if (!googleSub || !email || !emailVerified) {
      return finish(res, 'Le compte Google doit disposer d’une adresse e-mail vérifiée.');
    }

    await ensureSchema();
    const sql = getSql();

    // First, reuse an account already linked to this exact Google identity.
    let rows = await sql`SELECT id, full_name, email, role FROM parents WHERE google_sub = ${googleSub} LIMIT 1`;
    let parent = rows[0] as any;

    if (!parent) {
      // A verified Google email proves control of this email address. Link it to
      // the existing parent instead of creating a duplicate account or blocking login.
      const existingRows = await sql`SELECT id, full_name, email, role, google_sub FROM parents WHERE lower(email) = ${email} LIMIT 1`;
      const existing = existingRows[0] as any;

      if (existing) {
        if (existing.google_sub && existing.google_sub !== googleSub) {
          return finish(res, 'Cette adresse est déjà associée à un autre compte Google. Contacte le support pour sécuriser ton compte.');
        }

        if (!existing.google_sub) {
          const linkedRows = await sql`UPDATE parents
            SET google_sub = ${googleSub}
            WHERE id = ${existing.id} AND google_sub IS NULL
            RETURNING id, full_name, email, role`;
          parent = linkedRows[0] as any;

          // Handle a simultaneous OAuth callback without overwriting another link.
          if (!parent) {
            const currentRows = await sql`SELECT id, full_name, email, role, google_sub FROM parents WHERE id = ${existing.id} LIMIT 1`;
            const current = currentRows[0] as any;
            if (current?.google_sub === googleSub) parent = current;
            else return finish(res, 'Cette adresse vient d’être associée à un autre compte Google. Réessaie ou contacte le support.');
          }
        } else {
          parent = existing;
        }
      } else {
        // New Google accounts still require the explicit parental-consent step.
        if (consentFlag !== '1') {
          return finish(res, 'Pour créer un compte, confirme le consentement parental sur le formulaire d’inscription.');
        }
        rows = await sql`INSERT INTO parents (full_name, email, password_hash, google_sub, parental_consent_at)
          VALUES (${fullName}, ${email}, NULL, ${googleSub}, NOW())
          RETURNING id, full_name, email, role`;
        parent = rows[0] as any;
      }
    }

    const session = await createSession(parent.id);
    setSessionCookie(res, session);
    const sessionCookie = res.getHeader('Set-Cookie');
    const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
    res.setHeader('Set-Cookie', [
      sessionCookie,
      `ivoire_google_state=; HttpOnly; Path=/api/auth/google; SameSite=Lax; Max-Age=0${secure}`,
    ]);
    return res.redirect(302, '/');
  } catch (error) {
    console.error('Google OAuth callback failed', error);
    return finish(res, 'Impossible de terminer la connexion Google. Réessaie.');
  }
}
