import { randomBytes } from 'node:crypto';
import { methodNotAllowed } from '../../lib/server/db.js';

export default function handler(req: any, res: any) {
  if (req.method !== 'GET') return methodNotAllowed(res, 'GET');
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const redirectUri = process.env.GOOGLE_REDIRECT_URI;
  if (!clientId || !redirectUri) return res.status(503).send('Connexion Google non configurée.');
  const state = randomBytes(32).toString('hex');
  const consent = req.query?.consent === '1' ? '1' : '0';
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `ivoire_google_state=${state}.${consent}; HttpOnly; Path=/api/auth/google; SameSite=Lax; Max-Age=600${secure}`);
  const url = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  url.searchParams.set('client_id', clientId);
  url.searchParams.set('redirect_uri', redirectUri);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('scope', 'openid email profile');
  url.searchParams.set('state', state);
  url.searchParams.set('prompt', 'select_account');
  return res.redirect(302, url.toString());
}
