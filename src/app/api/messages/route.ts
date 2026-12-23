import { NextResponse, type NextRequest } from 'next/server';
import { addMessage, commentsEnabled } from '@/lib/comments';
import { EMAIL_RE, field, spamCheck } from '@/lib/spam';

export const dynamic = 'force-dynamic';

/** POST {name, email, subject?, body, path?}: a private message to the editorial team, never published. */
export async function POST(req: NextRequest) {
  if (!commentsEnabled()) return NextResponse.json({ error: 'Messages are not switched on yet. Please try again later.' }, { status: 503 });
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  const name = field(b, 'name', 60), email = field(b, 'email', 120), subject = field(b, 'subject', 120), body = field(b, 'body', 4000);
  const path = field(b, 'path', 200).replace(/[^\w\-/.]/g, '') || '/';
  if (name.length < 2 || body.length < 10 || !EMAIL_RE.test(email)) return NextResponse.json({ error: 'Please add your name, a valid email and a message of at least 10 characters.' }, { status: 400 });
  const spam = await spamCheck(req, b, body);
  if (spam === 'silent') return NextResponse.json({ ok: true });
  if (spam) return NextResponse.json({ error: spam.error }, { status: spam.status });
  await addMessage({ id: crypto.randomUUID(), path, name, email, subject, body, createdAt: new Date().toISOString() });
  return NextResponse.json({ ok: true }, { status: 201 });
}
