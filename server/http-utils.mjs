import { PublicError } from '../lib/store.mjs';

export const allowedKeys = new Set(['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ', 'shift']);

export const cleanName = (value) => String(value || 'Lữ khách').replace(/[\x00-\x1f]/g, '').slice(0, 20);

export function json(res, code, value, headers = {}) {
  res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers });
  res.end(JSON.stringify(value));
}

export async function body(req) {
  if (!req.headers['content-type']?.startsWith('application/json')) {
    throw new PublicError(415, 'Cần dữ liệu JSON.');
  }
  let text = '';
  for await (const chunk of req) {
    text += chunk;
    if (Buffer.byteLength(text) > 4096) throw new PublicError(413, 'Dữ liệu quá lớn.');
  }
  try {
    const value = JSON.parse(text);
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error();
    return value;
  } catch {
    throw new PublicError(400, 'JSON không hợp lệ.');
  }
}

export const cookieFor = (token, secure, expired = false) =>
  `aetheria=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${expired ? 0 : 604800}${secure ? '; Secure' : ''}`;

export const tokenFor = (req) => /(?:^|;\s*)aetheria=([a-f0-9]{64})(?:;|$)/.exec(req.headers.cookie || '')?.[1];

export const validOrigin = (req, publicOrigin, secure) =>
  !req.headers.origin || req.headers.origin === (publicOrigin || `${secure ? 'https' : 'http'}://${req.headers.host}`);

export function createAuthThrottler() {
  const attempts = new Map();
  return {
    check(req, username) {
      const ip = req.socket.remoteAddress;
      // Hosting proxies can share an address: do not lock out the whole room
      // after ten different people sign in. Keep the stricter account limit.
      for (const [key, limit] of [[`ip:${ip}`, 120], [`account:${ip}:${String(username).toLowerCase().slice(0, 24)}`, 10]]) {
        let entry = attempts.get(key);
        if (!entry || Date.now() > entry.until) {
          entry = { count: 0, until: Date.now() + 60000 };
          attempts.set(key, entry);
        }
        if (++entry.count > limit) throw new PublicError(429, 'Thử đăng nhập quá nhiều. Vui lòng đợi một phút.');
      }
    },
    prune() {
      const now = Date.now();
      for (const [ip, value] of attempts) {
        if (value.until < now) attempts.delete(ip);
      }
    }
  };
}
