/**
 * Comment storage on Upstash Redis via its REST API (no SDK dependency).
 * Keys: c:pending (list of ids) · c:item:<id> (JSON) · c:path:<path> (approved ids) · c:rl:<iphash> (rate limit).
 */
const URL_ = process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
export const commentsEnabled = () => Boolean(URL_ && TOKEN);

export type StoredComment = { id: string; path: string; name: string; emailHash: string; body: string; createdAt: string; status: 'pending' | 'approved'; parentId?: string };

async function redis<T = unknown>(...cmd: (string | number)[]): Promise<T> {
  const res = await fetch(URL_!, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, 'content-type': 'application/json' }, body: JSON.stringify(cmd), cache: 'no-store' });
  if (!res.ok) throw new Error(`redis ${res.status}`);
  return ((await res.json()) as { result: T }).result;
}

export async function sha256(s: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Allows 5 submissions per IP hash per hour. */
export async function rateLimited(ipHash: string) {
  const n = await redis<number>('INCR', `c:rl:${ipHash}`);
  if (n === 1) await redis('EXPIRE', `c:rl:${ipHash}`, 3600);
  return n > 5;
}

export async function addPending(c: StoredComment) {
  await redis('SET', `c:item:${c.id}`, JSON.stringify(c));
  await redis('RPUSH', 'c:pending', c.id);
}

export async function approved(path: string) {
  const ids = await redis<string[]>('LRANGE', `c:path:${path}`, 0, 199);
  if (!ids?.length) return [];
  const raw = await redis<(string | null)[]>('MGET', ...ids.map((i) => `c:item:${i}`));
  return raw.filter(Boolean).map((r) => JSON.parse(r!) as StoredComment).filter((c) => c.status === 'approved');
}

export async function pending() {
  const ids = await redis<string[]>('LRANGE', 'c:pending', 0, 199);
  if (!ids?.length) return [];
  const raw = await redis<(string | null)[]>('MGET', ...ids.map((i) => `c:item:${i}`));
  return raw.filter(Boolean).map((r) => JSON.parse(r!) as StoredComment);
}

export async function moderate(id: string, action: 'approve' | 'delete') {
  const raw = await redis<string | null>('GET', `c:item:${id}`);
  if (!raw) return false;
  const c = JSON.parse(raw) as StoredComment;
  await redis('LREM', 'c:pending', 0, id);
  if (action === 'delete') { await redis('DEL', `c:item:${id}`); await redis('LREM', `c:path:${c.path}`, 0, id); return true; }
  c.status = 'approved';
  await redis('SET', `c:item:${id}`, JSON.stringify(c));
  await redis('RPUSH', `c:path:${c.path}`, id);
  return true;
}
