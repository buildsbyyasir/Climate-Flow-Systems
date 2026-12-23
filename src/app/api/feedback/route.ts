import { NextResponse, type NextRequest } from 'next/server';
import { addFeedbackNote, addVote, commentsEnabled, rateLimited, sha256 } from '@/lib/comments';
import { isSitePage } from '@/lib/pageKinds';
import { field, spamCheck } from '@/lib/spam';

export const dynamic = 'force-dynamic';

/** POST {path, helpful, note?}. A bare vote has its own, looser rate limit; a written note goes through the full spam checks. */
export async function POST(req: NextRequest) {
  if (!commentsEnabled()) return NextResponse.json({ error: 'Feedback is not switched on yet. Please try again later.' }, { status: 503 });
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  const path = field(b, 'path', 200), note = field(b, 'note', 2000);
  if (!isSitePage(path) || typeof b.helpful !== 'boolean') return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });

  if (!note) {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
    if (await rateLimited(await sha256(`${process.env.COMMENTS_IP_SALT ?? ''}:${ip}`), 'v', 40)) return NextResponse.json({ ok: true });
    await addVote(path, b.helpful);
    return NextResponse.json({ ok: true }, { status: 201 });
  }
  const spam = await spamCheck(req, b, note);
  if (spam === 'silent') return NextResponse.json({ ok: true });
  if (spam) return NextResponse.json({ error: spam.error }, { status: spam.status });
  if (note.length < 5) return NextResponse.json({ error: 'Please write a little more.' }, { status: 400 });
  await addFeedbackNote({ id: crypto.randomUUID(), path, helpful: b.helpful, note, createdAt: new Date().toISOString() });
  return NextResponse.json({ ok: true }, { status: 201 });
}
