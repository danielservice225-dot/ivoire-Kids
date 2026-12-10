import { hash } from 'bcryptjs';
import { ensureSchema, getSql, createSession, setSessionCookie, methodNotAllowed } from '../../lib/server/db.js';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, 'POST');
  const fullName = String(req.body?.fullName || '').trim().slice(0, 100);
  const email = String(req.body?.email || '').trim().toLowerCase().slice(0, 254);
  const password = String(req.body?.password || '');
  const parentalConsent = req.body?.parentalConsent === true;
  if (fullName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 10 || !parentalConsent) {
    return res.status(400).json({ error: 'Nom, e-mail valide, mot de passe de 10 caractères minimum et confirmation parentale requis.' });
  }
  try {
    await ensureSchema();
    const sql = getSql();
    const passwordHash = await hash(password, 12);
    const rows = await sql`INSERT INTO parents (full_name, email, password_hash, parental_consent_at)
      VALUES (${fullName}, ${email}, ${passwordHash}, NOW())
      ON CONFLICT (email) DO NOTHING
      RETURNING id, full_name, email, role`;
    if (!rows.length) return res.status(409).json({ error: 'Un compte existe déjà avec cette adresse e-mail.' });
    const parent = rows[0] as any;
    const token = await createSession(parent.id);
    setSessionCookie(res, token);
    return res.status(201).json({ parent: { id: parent.id, fullName: parent.full_name, email: parent.email, role: parent.role } });
  } catch (error) {
    console.error('Registration failed', error);
    return res.status(503).json({ error: 'Inscription indisponible. Vérifie la configuration Neon et AUTH_SECRET.' });
  }
}
