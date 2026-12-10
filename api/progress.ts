import { ensureSchema, getSql, getSessionParentId, methodNotAllowed } from '../lib/server/db.js';

export default async function handler(req: any, res: any) {
  const parentId = await getSessionParentId(req);
  if (!parentId) return res.status(401).json({ error: 'Authentification requise.' });
  try {
    await ensureSchema();
    const sql = getSql();
    if (req.method === 'GET') {
      const rows = await sql`SELECT c.id AS "childId", c.name AS "childName", lp.progress, lp.updated_at AS "updatedAt"
        FROM children c LEFT JOIN learning_progress lp ON lp.child_id = c.id
        WHERE c.parent_id = ${parentId} ORDER BY c.created_at ASC LIMIT 1`;
      return res.status(200).json({ record: rows[0] || null });
    }
    if (req.method === 'PUT') {
      const progress = req.body?.progress;
      const childId = String(req.body?.childId || '');
      if (!progress || typeof progress !== 'object' || Array.isArray(progress) || !childId) {
        return res.status(400).json({ error: 'Données de progression invalides.' });
      }
      const owned = await sql`SELECT id FROM children WHERE id = ${childId} AND parent_id = ${parentId} LIMIT 1`;
      if (!owned.length) return res.status(404).json({ error: 'Profil enfant introuvable.' });
      await sql`INSERT INTO learning_progress (child_id, progress, updated_at)
        VALUES (${childId}, ${JSON.stringify(progress)}::jsonb, NOW())
        ON CONFLICT (child_id) DO UPDATE SET progress = EXCLUDED.progress, updated_at = NOW()`;
      return res.status(200).json({ ok: true });
    }
    return methodNotAllowed(res, 'GET, PUT');
  } catch (error) {
    console.error('Progress API failed', error);
    return res.status(503).json({ error: 'Impossible d’enregistrer la progression.' });
  }
}
