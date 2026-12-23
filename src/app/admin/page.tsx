import type { Metadata } from 'next';
import { AdminInbox } from './AdminInbox';

export const metadata: Metadata = { title: 'Inbox', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <div className="container admin" style={{ padding: '32px 0 64px' }}>
      <h1>Comments, messages and feedback</h1>
      <AdminInbox />
    </div>
  );
}
