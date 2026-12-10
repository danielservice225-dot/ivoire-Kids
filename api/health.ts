import { ensureSchema, getSql, methodNotAllowed } from '../lib/server/db.js';

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') return methodNotAllowed(res, 'GET');
  try {
    await ensureSchema();
    const sql = getSql();
    const rows = await sql`SELECT NOW() AS server_time, current_database() AS database`;
    return res.status(200).json({ status: 'ok', database: rows[0]?.database, serverTime: rows[0]?.server_time });
  } catch (error) {
    console.error('Health check failed', error);
    return res.status(503).json({ status: 'error', message: 'Neon database unavailable or environment variables missing.' });
  }
}
