import { NextResponse, type NextRequest } from 'next/server';
import { commentsEnabled, moderate, pending } from '@/lib/comments';

export const dynamic = 'force-dynamic';

function authorized(req: NextRequest) {
  const token = process.env.COMMENTS_ADMIN_TOKEN;
  return Boolean(token && token.length >= 24 && req.headers.get('authorization') === `Bearer ${token}`);
}

/** GET: list pending comments. POST {id, action: "approve"|"delete"}. Requires Authorization: Bearer <COMMENTS_ADMIN_TOKEN>. */
export async function GET(req: NextRequest) {
  if (!commentsEnabled()) return NextResponse.json({ error: 'not configured' }, { status: 503 });
  if (!authorized(req)) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  return NextResponse.json({ pending: await pending() });
}

export async function POST(req: NextRequest) {
  if (!commentsEnabled()) return NextResponse.json({ error: 'not configured' }, { status: 503 });
  if (!authorized(req)) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const { id, action } = (await req.json().catch(() => ({}))) as { id?: string; action?: string };
  if (!id || (action !== 'approve' && action !== 'delete')) return NextResponse.json({ error: 'id and action required' }, { status: 400 });
  return NextResponse.json({ ok: await moderate(id, action) });
}
