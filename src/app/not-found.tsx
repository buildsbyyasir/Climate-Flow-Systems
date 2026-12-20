import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container" style={{ padding: '80px 32px' }}>
      <h1>Page not found</h1>
      <p>This page does not exist or has not been published yet. Try the <Link href="/tools">calculators</Link> or <Link href="/resources">Engineering Library</Link>.</p>
    </div>
  );
}
