import { neon } from '@neondatabase/serverless';
import { SignJWT, jwtVerify } from 'jose';

const connectionString = process.env.DATABASE_URL;
const authSecret = process.env.AUTH_SECRET;

export function getSql() {
  if (!connectionString) throw new Error('DATABASE_URL is missing');
  return neon(connectionString);
}

export async function ensureSchema() {
  const sql = getSql();
  await sql`CREATE TABLE IF NOT EXISTS parents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT,\n    google_sub TEXT UNIQUE,
    role TEXT NOT NULL DEFAULT 'parent' CHECK (role IN ('parent','admin')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;
  await sql`ALTER TABLE parents ADD COLUMN IF NOT EXISTS parental_consent_at TIMESTAMPTZ`;\n  await sql`ALTER TABLE parents ALTER COLUMN password_hash DROP NOT NULL`;\n  await sql`ALTER TABLE parents ADD COLUMN IF NOT EXISTS google_sub TEXT UNIQUE`;
  await sql`CREATE TABLE IF NOT EXISTS children (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parent_id UUID NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    age_group TEXT NOT NULL CHECK (age_group IN ('5-7','8-10','11-12')),
    selected_peuple_id TEXT NOT NULL DEFAULT 'baoule',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;
  await sql`CREATE TABLE IF NOT EXISTS learning_progress (
    child_id UUID PRIMARY KEY REFERENCES children(id) ON DELETE CASCADE,
    progress JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;
  await sql`CREATE TABLE IF NOT EXISTS cultural_peuples (
    id TEXT PRIMARY KEY,
    data JSONB NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;
  await sql`CREATE INDEX IF NOT EXISTS children_parent_id_idx ON children(parent_id)`;
}

export function setSessionCookie(res: any, token: string) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `ivoire_session=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=604800${secure}`);
}

export function clearSessionCookie(res: any) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `ivoire_session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0${secure}`);
}

export async function createSession(parentId: string) {
  if (!authSecret) throw new Error('AUTH_SECRET is missing');
  return new SignJWT({ sub: parentId })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(new TextEncoder().encode(authSecret));
}

export async function getSessionParentId(req: any): Promise<string | null> {
  if (!authSecret) return null;
  const cookie = String(req.headers.cookie || '');
  const token = cookie.split(';').map((part: string) => part.trim()).find((part: string) => part.startsWith('ivoire_session='))?.slice('ivoire_session='.length);
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(authSecret));
    return typeof payload.sub === 'string' ? payload.sub : null;
  } catch {
    return null;
  }
}

export function methodNotAllowed(res: any, allowed: string) {
  res.setHeader('Allow', allowed);
  return res.status(405).json({ error: 'Méthode non autorisée.' });
}
