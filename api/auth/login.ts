import { compare } from 'bcryptjs';
import { ensureSchema, getSql, createSession, setSessionCookie, methodNotAllowed } from '../../lib/server/db.js';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, 'POST');
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  if (!email || !password) return res.status(400).json({ error: 'E-mail et mot de passe requis.' });
  try {
    await ensureSchema();
    const sql = getSql();
    const rows = await sql`SELECT id, full_name, email, role, password_hash FROM parents WHERE email = ${email} LIMIT 1`;
    const parent = rows[0] as any;
    if (!parent || !parent.password_hash || !(await compare(password, parent.password_hash))) {
      return res.status(401).json({ error: 'Adresse e-mail ou mot de passe incorrect.' });
    }
    const token = await createSession(parent.id);
    setSessionCookie(res, token);
    return res.status(200).json({ parent: { id: parent.id, fullName: parent.full_name, email: parent.email, role: parent.role } });
  } catch (error) {
    console.error('Login failed', error);
    return res.status(503).json({ error: 'Connexion indisponible. Vérifie la configuration Neon et AUTH_SECRET.' });
  }
}
