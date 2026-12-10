import { ensureSchema, getSql, getSessionParentId, methodNotAllowed } from '../lib/server/db.js';

export default async function handler(req: any, res: any) {
  const parentId = await getSessionParentId(req);
  if (!parentId) return res.status(401).json({ error: 'Authentification requise.' });
  try {
    await ensureSchema();
    const sql = getSql();
    if (req.method === 'GET') {
      const rows = await sql`SELECT id, name, age_group AS "ageGroup", selected_peuple_id AS "selectedPeupleId", created_at AS "createdAt" FROM children WHERE parent_id = ${parentId} ORDER BY created_at ASC`;
      return res.status(200).json({ children: rows });
    }
    if (req.method === 'POST') {
      const name = String(req.body?.name || '').trim().slice(0, 80);
      const ageGroup = String(req.body?.ageGroup || '');
      const selectedPeupleId = String(req.body?.selectedPeupleId || 'baoule').slice(0, 80);
      if (name.length < 2 || !['5-7','8-10','11-12'].includes(ageGroup)) {
        return res.status(400).json({ error: 'Nom et tranche d’âge valides requis.' });
      }
      const rows = await sql`INSERT INTO children (parent_id, name, age_group, selected_peuple_id)
        VALUES (${parentId}, ${name}, ${ageGroup}, ${selectedPeupleId})
        RETURNING id, name, age_group AS "ageGroup", selected_peuple_id AS "selectedPeupleId"`;
      return res.status(201).json({ child: rows[0] });
    }
    return methodNotAllowed(res, 'GET, POST');
  } catch (error) {
    console.error('Children API failed', error);
    return res.status(503).json({ error: 'Impossible de charger les profils enfants.' });
  }
}
