/**
 * Comment storage on Upstash Redis via its REST API (no SDK dependency).
 * Keys: c:pending (list of ids) · c:item:<id> (JSON) · c:path:<path> (approved ids) · c:rl:<iphash> (rate limit).
 */
// The Vercel Marketplace Upstash integration names these KV_REST_API_URL / KV_REST_API_TOKEN, with an optional
// prefix (this project uses CLIMATEFLOWSYSTEMS_); accept any of those spellings.
const env = (...keys: string[]) => keys.map((k) => process.env[k]).find((v) => v);
const URL_ = env('UPSTASH_REDIS_REST_URL', 'KV_REST_API_URL', 'CLIMATEFLOWSYSTEMS_KV_REST_API_URL');
const TOKEN = env('UPSTASH_REDIS_REST_TOKEN', 'KV_REST_API_TOKEN', 'CLIMATEFLOWSYSTEMS_KV_REST_API_TOKEN');
/** Secret mixed into IP hashes. COMMENTS_IP_SALT if set; otherwise the store's own secret token, so IPs are never hashed unsalted. */
export const ipSalt = () => process.env.COMMENTS_IP_SALT ?? TOKEN ?? '';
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

/** Allows `max` submissions per IP hash per hour for each kind of form (default: comments and messages). */
export async function rateLimited(ipHash: string, kind = 'c', max = 8) {
  const key = `${kind}:rl:${ipHash}`;
  const n = await redis<number>('INCR', key);
  if (n === 1) await redis('EXPIRE', key, 3600);
  return n > max;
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

/* ---------- Page feedback ("Was this page helpful?") and private messages ----------
 * f:yes / f:no (sorted sets: path → votes) · f:notes (list of ids) · f:item:<id> (JSON)
 * m:inbox (list of ids) · m:item:<id> (JSON). Lists are trimmed so storage stays inside the free tier.
 */
export type FeedbackNote = { id: string; path: string; helpful: boolean; note: string; createdAt: string };
export type StoredMessage = { id: string; path: string; name: string; email: string; subject: string; body: string; createdAt: string };

export async function addVote(path: string, helpful: boolean) {
  await redis('ZINCRBY', helpful ? 'f:yes' : 'f:no', 1, path);
}

export async function addFeedbackNote(n: FeedbackNote) {
  await redis('SET', `f:item:${n.id}`, JSON.stringify(n));
  await redis('LPUSH', 'f:notes', n.id);
  await redis('LTRIM', 'f:notes', 0, 999);
}

export async function addMessage(m: StoredMessage) {
  await redis('SET', `m:item:${m.id}`, JSON.stringify(m));
  await redis('LPUSH', 'm:inbox', m.id);
  await redis('LTRIM', 'm:inbox', 0, 999);
}

async function listItems<T>(listKey: string, prefix: string, n = 200): Promise<T[]> {
  const ids = await redis<string[]>('LRANGE', listKey, 0, n - 1);
  if (!ids?.length) return [];
  const raw = await redis<(string | null)[]>('MGET', ...ids.map((i) => `${prefix}${i}`));
  return raw.filter(Boolean).map((r) => JSON.parse(r!) as T);
}

export const messages = () => listItems<StoredMessage>('m:inbox', 'm:item:');
export const feedbackNotes = () => listItems<FeedbackNote>('f:notes', 'f:item:');

/** Vote totals per page, most votes first. */
export async function voteTotals() {
  const pairs = async (key: string) => {
    const flat = await redis<string[]>('ZREVRANGE', key, 0, 499, 'WITHSCORES');
    const m = new Map<string, number>();
    for (let i = 0; i < (flat?.length ?? 0); i += 2) m.set(flat[i], Number(flat[i + 1]));
    return m;
  };
  const [yes, no] = await Promise.all([pairs('f:yes'), pairs('f:no')]);
  const paths = new Set([...yes.keys(), ...no.keys()]);
  return [...paths].map((path) => ({ path, yes: yes.get(path) ?? 0, no: no.get(path) ?? 0 })).sort((a, b) => b.yes + b.no - (a.yes + a.no));
}

export async function removeItem(kind: 'message' | 'note', id: string) {
  const [list, prefix] = kind === 'message' ? ['m:inbox', 'm:item:'] : ['f:notes', 'f:item:'];
  await redis('LREM', list, 0, id);
  await redis('DEL', `${prefix}${id}`);
  return true;
}
