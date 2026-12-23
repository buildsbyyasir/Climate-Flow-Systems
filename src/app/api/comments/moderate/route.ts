import { NextResponse, type NextRequest } from 'next/server';
import { commentsEnabled, feedbackNotes, messages, moderate, pending, removeItem, voteTotals } from '@/lib/comments';

export const dynamic = 'force-dynamic';

function authorized(req: NextRequest) {
  const token = process.env.COMMENTS_ADMIN_TOKEN;
  return Boolean(token && token.length >= 24 && req.headers.get('authorization') === `Bearer ${token}`);
}

/**
 * GET: the inbox (pending comments, private messages, written feedback, helpful votes per page).
 * POST {kind: "comment"|"message"|"note", id, action: "approve"|"delete"}.
 * Both require Authorization: Bearer <COMMENTS_ADMIN_TOKEN>.
 */
export async function GET(req: NextRequest) {
  if (!commentsEnabled()) return NextResponse.json({ error: 'Storage is not configured.' }, { status: 503 });
  if (!authorized(req)) return NextResponse.json({ error: 'Wrong or missing admin key.' }, { status: 401 });
  const [p, m, n, v] = await Promise.all([pending(), messages(), feedbackNotes(), voteTotals()]);
  return NextResponse.json({ pending: p.map((c) => ({ id: c.id, path: c.path, name: c.name, body: c.body, createdAt: c.createdAt, parentId: c.parentId })), messages: m, notes: n, votes: v }, { headers: { 'cache-control': 'no-store' } });
}

export async function POST(req: NextRequest) {
  if (!commentsEnabled()) return NextResponse.json({ error: 'Storage is not configured.' }, { status: 503 });
  if (!authorized(req)) return NextResponse.json({ error: 'Wrong or missing admin key.' }, { status: 401 });
  const { id, action, kind = 'comment' } = (await req.json().catch(() => ({}))) as { id?: string; action?: string; kind?: string };
  if (!id || (action !== 'approve' && action !== 'delete')) return NextResponse.json({ error: 'id and action required' }, { status: 400 });
  if (kind === 'message' || kind === 'note') return NextResponse.json({ ok: action === 'delete' ? await removeItem(kind, id) : false });
  return NextResponse.json({ ok: await moderate(id, action) });
}
