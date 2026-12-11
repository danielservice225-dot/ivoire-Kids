import { ensureSchema, getSql, getSessionParentId, methodNotAllowed } from '../lib/server/db.js';

type PathLesson = {
  id: string; title: string; theme: string; objective: string; discovery: string;
  activity: string; question: string; choices: string[]; answer: string;
  source?: { label: string; url: string }; status: 'BROUILLON' | 'PUBLIE';
};

function validLesson(value: any): value is PathLesson {
  return value && typeof value.id === 'string' && value.id.length <= 80
    && ['title','theme','objective','discovery','activity','question','answer'].every((key) => typeof value[key] === 'string' && value[key].trim().length > 0 && value[key].length <= 5000)
    && Array.isArray(value.choices) && value.choices.length >= 2 && value.choices.length <= 6
    && value.choices.every((choice: unknown) => typeof choice === 'string' && choice.length <= 300)
    && value.choices.includes(value.answer)
    && ['BROUILLON','PUBLIE'].includes(value.status)
    && (!value.source || (typeof value.source.label === 'string' && typeof value.source.url === 'string' && /^https:\/\//.test(value.source.url)));
}

export default async function handler(req: any, res: any) {
  if (!['GET','PUT'].includes(req.method)) return methodNotAllowed(res, 'GET, PUT');
  const parentId = await getSessionParentId(req);
  if (!parentId) return res.status(401).json({ error: 'Authentification requise.' });
  try {
    await ensureSchema();
    const sql = getSql();
    const parentRows = await sql`SELECT role FROM parents WHERE id = ${parentId} LIMIT 1`;
    if (!parentRows.length) return res.status(401).json({ error: 'Session invalide.' });
    const isAdmin = parentRows[0].role === 'admin';
    const peupleId = String(req.method === 'GET' ? req.query?.peupleId || '' : req.body?.peupleId || '');
    if (!/^[a-z0-9-]{2,80}$/.test(peupleId)) return res.status(400).json({ error: 'Ethnie sélectionnée invalide.' });

    await sql`CREATE TABLE IF NOT EXISTS learning_path_content (
      peuple_id TEXT PRIMARY KEY,
      lessons JSONB NOT NULL DEFAULT '[]'::jsonb,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`;

    if (req.method === 'GET') {
      const rows = await sql`SELECT lessons FROM learning_path_content WHERE peuple_id = ${peupleId} LIMIT 1`;
      const lessons = Array.isArray(rows[0]?.lessons) ? rows[0].lessons as PathLesson[] : [];
      return res.status(200).json({ lessons: isAdmin ? lessons : lessons.filter((lesson) => lesson.status === 'PUBLIE') });
    }
    if (!isAdmin) return res.status(403).json({ error: 'Accès réservé aux administrateurs.' });
    const lessons = req.body?.lessons;
    if (!Array.isArray(lessons) || lessons.length > 100 || !lessons.every(validLesson)) {
      return res.status(400).json({ error: 'Le contenu du parcours est invalide. Vérifie les champs, les réponses et les sources.' });
    }
    await sql`INSERT INTO learning_path_content (peuple_id, lessons, updated_at)
      VALUES (${peupleId}, ${JSON.stringify(lessons)}::jsonb, NOW())
      ON CONFLICT (peuple_id) DO UPDATE SET lessons = EXCLUDED.lessons, updated_at = NOW()`;
    return res.status(200).json({ ok: true, count: lessons.length });
  } catch (error) {
    console.error('Learning path content API failed', error);
    return res.status(503).json({ error: 'Impossible de charger ou enregistrer le parcours.' });
  }
}
