import { NextResponse, type NextRequest } from 'next/server';
import { addPending, approved, commentsEnabled, rateLimited, sha256 } from '@/lib/comments';
import { isPublished } from '@/lib/site';
import { ARTICLES } from '@/content/articles';

export const dynamic = 'force-dynamic';
const off = () => NextResponse.json({ error: 'Comments are not configured.' }, { status: 503 });
const canComment = (path: string) => isPublished(path) && (ARTICLES[path]?.comments ?? path.startsWith('/tools/'));

export async function GET(req: NextRequest) {
  // Reading is never an error: without storage the thread is simply closed (no console noise).
  if (!commentsEnabled()) return NextResponse.json({ enabled: false, comments: [] });
  const path = req.nextUrl.searchParams.get('path') ?? '';
  if (!canComment(path)) return NextResponse.json({ enabled: false, comments: [] });
  const list = await approved(path);
  // Never expose email hashes publicly.
  return NextResponse.json({ enabled: true, comments: list.map(({ id, name, body, createdAt, parentId }) => ({ id, name, body, createdAt, parentId })) }, { headers: { 'cache-control': 's-maxage=60, stale-while-revalidate=300' } });
}

export async function POST(req: NextRequest) {
  if (!commentsEnabled()) return off();
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  const str = (k: string, max: number) => (typeof b[k] === 'string' ? (b[k] as string).trim().slice(0, max) : '');
  const path = str('path', 200), name = str('name', 60), email = str('email', 120), body = str('body', 3000), parentId = str('parentId', 40);

  // Spam controls: honeypot, minimum time on page, link limit, rate limit.
  if (str('website', 200)) return NextResponse.json({ ok: true });
  if (typeof b.elapsed !== 'number' || b.elapsed < 4000) return NextResponse.json({ error: 'Please take a moment before submitting.' }, { status: 400 });
  if (!canComment(path)) return NextResponse.json({ error: 'Comments are closed on this page.' }, { status: 400 });
  if (name.length < 2 || body.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: 'Please add your name, a valid email and a comment of at least 10 characters.' }, { status: 400 });
  if ((body.match(/https?:\/\//g) ?? []).length > 1) return NextResponse.json({ error: 'Please include at most one link.' }, { status: 400 });

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  const ipHash = await sha256(`${process.env.COMMENTS_IP_SALT ?? ''}:${ip}`);
  if (await rateLimited(ipHash)) return NextResponse.json({ error: 'Too many comments. Try again later.' }, { status: 429 });

  await addPending({ id: crypto.randomUUID(), path, name, emailHash: await sha256(email.toLowerCase()), body, createdAt: new Date().toISOString(), status: 'pending', parentId: parentId || undefined });
  return NextResponse.json({ ok: true }, { status: 201 });
}
