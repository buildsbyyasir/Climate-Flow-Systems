import { NextResponse, type NextRequest } from 'next/server';
import { addPending, approved, commentsEnabled, sha256 } from '@/lib/comments';
import { commentsOpen, isSitePage } from '@/lib/pageKinds';
import { EMAIL_RE, field, spamCheck } from '@/lib/spam';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const path = req.nextUrl.searchParams.get('path') ?? '';
  const open = commentsOpen(path), known = isSitePage(path);
  // Reading is never an error: without storage the thread is simply empty.
  if (!commentsEnabled() || !open) return NextResponse.json({ enabled: commentsEnabled(), open, known, comments: [] });
  const list = await approved(path);
  // Never expose email hashes publicly.
  return NextResponse.json({ enabled: true, open, known, comments: list.map(({ id, name, body, createdAt, parentId }) => ({ id, name, body, createdAt, parentId })) }, { headers: { 'cache-control': 's-maxage=60, stale-while-revalidate=300' } });
}

export async function POST(req: NextRequest) {
  if (!commentsEnabled()) return NextResponse.json({ error: 'Comments are not switched on yet. Please try again later.' }, { status: 503 });
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  const path = field(b, 'path', 200), name = field(b, 'name', 60), email = field(b, 'email', 120), body = field(b, 'body', 3000), parentId = field(b, 'parentId', 40);
  if (!commentsOpen(path)) return NextResponse.json({ error: 'Comments are closed on this page.' }, { status: 400 });
  if (name.length < 2 || body.length < 10 || !EMAIL_RE.test(email)) return NextResponse.json({ error: 'Please add your name, a valid email and a comment of at least 10 characters.' }, { status: 400 });
  const spam = await spamCheck(req, b, body);
  if (spam === 'silent') return NextResponse.json({ ok: true });
  if (spam) return NextResponse.json({ error: spam.error }, { status: spam.status });
  await addPending({ id: crypto.randomUUID(), path, name, emailHash: await sha256(email.toLowerCase()), body, createdAt: new Date().toISOString(), status: 'pending', parentId: parentId || undefined });
  return NextResponse.json({ ok: true }, { status: 201 });
}
