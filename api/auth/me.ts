import { ensureSchema, getSql, getSessionParentId, methodNotAllowed } from '../../lib/server/db.js';

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') return methodNotAllowed(res, 'GET');
  try {
    const parentId = await getSessionParentId(req);
    if (!parentId) return res.status(401).json({ error: 'Session absente ou expirée.' });
    await ensureSchema();
    const sql = getSql();
    const rows = await sql`SELECT id, full_name, email, role FROM parents WHERE id = ${parentId} LIMIT 1`;
    if (!rows.length) return res.status(401).json({ error: 'Compte introuvable.' });
    const parent = rows[0] as any;
    return res.status(200).json({ parent: { id: parent.id, fullName: parent.full_name, email: parent.email, role: parent.role } });
  } catch (error) {
    console.error('Session lookup failed', error);
    return res.status(503).json({ error: 'Service temporairement indisponible.' });
  }
}
