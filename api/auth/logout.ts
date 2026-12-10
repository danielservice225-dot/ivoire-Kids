import { clearSessionCookie, methodNotAllowed } from '../_lib/db';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return methodNotAllowed(res, 'POST');
  clearSessionCookie(res);
  return res.status(200).json({ ok: true });
}
