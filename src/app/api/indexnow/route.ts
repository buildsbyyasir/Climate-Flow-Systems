import { NextResponse, type NextRequest } from 'next/server';
import sitemap from '@/app/sitemap';
import { INDEXABLE, SITE } from '@/lib/site';

export const dynamic = 'force-dynamic';

/**
 * IndexNow (https://www.indexnow.org): tells Bing, Yandex, Seznam, Naver and other participating
 * engines which URLs are new or changed. Vercel Cron calls this once a day (vercel.json); it sends
 * the sitemap URLs whose lastmod falls within the last DAYS days. The key is public by design and
 * is also served as /<key>.txt from /public.
 */
const KEY = '21a3afd9bcb3cac56d5b9c2f91aaf4bf';
const DAYS = 2;

function fromCron(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (secret) return req.headers.get('authorization') === `Bearer ${secret}`;
  return (req.headers.get('user-agent') ?? '').startsWith('vercel-cron/');
}

export async function GET(req: NextRequest) {
  if (!INDEXABLE) return NextResponse.json({ skipped: 'not the production domain' });
  if (!fromCron(req)) return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });
  const since = Date.now() - DAYS * 86_400_000;
  const urlList = sitemap()
    .filter((e) => e.lastModified && new Date(e.lastModified).getTime() >= since)
    .map((e) => e.url);
  if (!urlList.length) return NextResponse.json({ submitted: 0 });
  const host = new URL(SITE.url).host;
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host, key: KEY, keyLocation: `${SITE.url}/${KEY}.txt`, urlList }),
      cache: 'no-store',
    });
    return NextResponse.json({ submitted: urlList.length, status: res.status }, { status: res.ok ? 200 : 502 });
  } catch (e) {
    return NextResponse.json({ submitted: 0, error: e instanceof Error ? e.message : 'request failed' }, { status: 502 });
  }
}
