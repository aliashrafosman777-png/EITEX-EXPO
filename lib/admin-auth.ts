import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const cookieName = 'eitex_admin';
const twelveHours = 12 * 60 * 60;
const config = () => ({ email: process.env.EITEX_ADMIN_EMAIL ?? '', password: process.env.EITEX_ADMIN_PASSWORD ?? '', secret: process.env.EITEX_SESSION_SECRET ?? '' });
const safeEqual = (a: string, b: string) => timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());
export const isConfigured = () => {
  const c = config();
  return Boolean(c.email && !c.email.endsWith('.local') && c.password.length >= 16 && c.secret.length >= 32 && !c.password.startsWith('replace-with-') && !c.secret.startsWith('replace-with-'));
};
export const checkCredentials = (email: string, password: string) => {
  const c = config();
  return isConfigured() && safeEqual(email.trim().toLowerCase(), c.email.toLowerCase()) && safeEqual(password, c.password);
};
export function createSession() {
  const c = config();
  const payload = Buffer.from(JSON.stringify({ email: c.email, expires: Date.now() + twelveHours * 1000 })).toString('base64url');
  const signature = createHmac('sha256', c.secret).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}
export function isAdmin(request: Request) {
  if (!isConfigured()) return false;
  const cookie = request.headers.get('cookie')?.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${cookieName}=`));
  const token = cookie?.slice(cookieName.length + 1);
  if (!token) return false;
  const [payload, signature, extra] = token.split('.');
  if (!payload || !signature || extra) return false;
  const c = config();
  const expected = createHmac('sha256', c.secret).update(payload).digest('base64url');
  if (!safeEqual(signature, expected)) return false;
  try {
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { email?: string; expires?: number };
    return session.email === c.email && typeof session.expires === 'number' && session.expires > Date.now();
  } catch { return false; }
}
export const sameOrigin = (request: Request) => {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try { return new URL(origin).host === (request.headers.get('host') || new URL(request.url).host); }
  catch { return false; }
};
export const sessionMaxAge = twelveHours;
