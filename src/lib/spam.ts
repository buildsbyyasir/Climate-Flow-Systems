import type { NextRequest } from 'next/server';
import { rateLimited, sha256 } from '@/lib/comments';

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Shared spam controls for every public form: honeypot, time on page, link limit and per-IP rate limit. */
export async function spamCheck(req: NextRequest, b: Record<string, unknown>, text: string): Promise<{ error: string; status: number } | 'silent' | null> {
  if (typeof b.website === 'string' && b.website.trim()) return 'silent';
  if (typeof b.elapsed !== 'number' || b.elapsed < 3000) return { error: 'Please take a moment before sending.', status: 400 };
  if ((text.match(/https?:\/\//g) ?? []).length > 1) return { error: 'Please include at most one link.', status: 400 };
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  const ipHash = await sha256(`${process.env.COMMENTS_IP_SALT ?? ''}:${ip}`);
  if (await rateLimited(ipHash)) return { error: 'Too many submissions from your connection. Please try again in an hour.', status: 429 };
  return null;
}

export const field = (b: Record<string, unknown>, k: string, max: number) => (typeof b[k] === 'string' ? (b[k] as string).trim().slice(0, max) : '');
