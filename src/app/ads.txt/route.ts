/** Serves ads.txt from the AdSense publisher id so it never needs a code change. */
export function GET() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.replace(/^ca-/, '');
  const body = client ? `google.com, ${client}, DIRECT, f08c47fec0942fa0\n` : '# AdSense not configured yet\n';
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
}
