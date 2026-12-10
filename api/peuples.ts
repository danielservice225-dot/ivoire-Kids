import { INITIAL_PEUPLES } from '../src/data/ivoireData.js';
import { ensureSchema, getSql, getSessionParentId, methodNotAllowed } from '../lib/server/db.js';

export default async function handler(req: any, res: any) {
  try {
    await ensureSchema();
    const sql = getSql();
    if (req.method === 'GET') {
      const rows = await sql`SELECT data FROM cultural_peuples WHERE id = 'catalog' LIMIT 1`;
      if (rows.length) return res.status(200).json({ peuples: rows[0].data });
      await sql`INSERT INTO cultural_peuples (id, data, updated_at)
        VALUES ('catalog', ${JSON.stringify(INITIAL_PEUPLES)}::jsonb, NOW())
        ON CONFLICT (id) DO NOTHING`;
      const seeded = await sql`SELECT data FROM cultural_peuples WHERE id = 'catalog' LIMIT 1`;
      return res.status(200).json({ peuples: seeded[0]?.data || INITIAL_PEUPLES });
    }
    if (req.method === 'PUT') {
      const parentId = await getSessionParentId(req);
      if (!parentId) return res.status(401).json({ error: 'Authentification requise.' });
      const admins = await sql`SELECT id FROM parents WHERE id = ${parentId} AND role = 'admin' LIMIT 1`;
      if (!admins.length) return res.status(403).json({ error: 'Droits administrateur requis.' });
      const peuples = req.body?.peuples;
      if (!Array.isArray(peuples) || peuples.length > 100) return res.status(400).json({ error: 'Catalogue culturel invalide.' });
      await sql`INSERT INTO cultural_peuples (id, data, updated_at)
        VALUES ('catalog', ${JSON.stringify(peuples)}::jsonb, NOW())
        ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`;
      return res.status(200).json({ ok: true });
    }
    return methodNotAllowed(res, 'GET, PUT');
  } catch (error) {
    console.error('Peuples API failed', error);
    return res.status(503).json({ error: 'Catalogue culturel indisponible.' });
  }
}
