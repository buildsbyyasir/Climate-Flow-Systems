'use client';

import { useCallback, useEffect, useState } from 'react';

type Comment = { id: string; path: string; name: string; body: string; createdAt: string; parentId?: string };
type Message = { id: string; path: string; name: string; email: string; subject: string; body: string; createdAt: string };
type Note = { id: string; path: string; helpful: boolean; note: string; createdAt: string };
type Data = { pending: Comment[]; messages: Message[]; notes: Note[]; votes: { path: string; yes: number; no: number }[] };

const when = (iso: string) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });

/** Owner inbox. The admin key (COMMENTS_ADMIN_TOKEN) is kept only in this browser tab's session storage. */
export function AdminInbox() {
  const [key, setKey] = useState('');
  const [data, setData] = useState<Data | null>(null);
  const [err, setErr] = useState('');
  const [tab, setTab] = useState<'pending' | 'messages' | 'notes' | 'votes'>('pending');

  const load = useCallback(async (k: string) => {
    setErr('');
    const r = await fetch('/api/comments/moderate', { headers: { authorization: `Bearer ${k}` }, cache: 'no-store' }).catch(() => null);
    const d = r ? await r.json().catch(() => ({})) : {};
    if (!r?.ok) { setErr(d.error ?? 'Could not load the inbox.'); setData(null); return; }
    sessionStorage.setItem('cfs-admin', k); setData(d);
  }, []);

  useEffect(() => { const k = sessionStorage.getItem('cfs-admin'); if (k) { setKey(k); load(k); } }, [load]);

  async function act(kind: 'comment' | 'message' | 'note', id: string, action: 'approve' | 'delete') {
    if (action === 'delete' && !confirm('Delete this permanently?')) return;
    await fetch('/api/comments/moderate', { method: 'POST', headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' }, body: JSON.stringify({ kind, id, action }) });
    load(key);
  }

  if (!data) return (
    <form className="fb-form" style={{ maxWidth: 480 }} onSubmit={(e) => { e.preventDefault(); load(key); }}>
      <label className="field" htmlFor="ak">Admin key<input id="ak" type="password" value={key} onChange={(e) => setKey(e.target.value)} autoComplete="current-password" required /></label>
      <button className="btn" type="submit">Open inbox</button>
      {err && <p className="fb-msg err" role="status">{err}</p>}
    </form>
  );

  const tabs = [
    ['pending', `Comments to review (${data.pending.length})`], ['messages', `Private messages (${data.messages.length})`],
    ['notes', `Written feedback (${data.notes.length})`], ['votes', `Helpful votes (${data.votes.length} pages)`],
  ] as const;
  return (
    <div className="inbox">
      <div className="inbox-tabs" role="tablist">
        {tabs.map(([t, label]) => <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{label}</button>)}
        <button className="linkish" onClick={() => load(key)}>Refresh</button>
        <button className="linkish" onClick={() => { sessionStorage.removeItem('cfs-admin'); setData(null); setKey(''); }}>Sign out</button>
      </div>
      {tab === 'pending' && (data.pending.length ? data.pending.map((c) => (
        <article key={c.id} className="inbox-item">
          <p className="meta"><a href={c.path} target="_blank" rel="noreferrer">{c.path}</a> · {c.name} · {when(c.createdAt)}{c.parentId ? ' · reply' : ''}</p>
          <p>{c.body}</p>
          <button className="btn" onClick={() => act('comment', c.id, 'approve')}>Publish</button> <button className="btn btn-quiet" onClick={() => act('comment', c.id, 'delete')}>Delete</button>
        </article>
      )) : <p>No comments waiting.</p>)}
      {tab === 'messages' && (data.messages.length ? data.messages.map((m) => (
        <article key={m.id} className="inbox-item">
          <p className="meta">{m.subject} · {m.name} · <a href={`mailto:${m.email}`}>{m.email}</a> · {when(m.createdAt)} · from <a href={m.path} target="_blank" rel="noreferrer">{m.path}</a></p>
          <p style={{ whiteSpace: 'pre-wrap' }}>{m.body}</p>
          <button className="btn btn-quiet" onClick={() => act('message', m.id, 'delete')}>Delete</button>
        </article>
      )) : <p>No messages.</p>)}
      {tab === 'notes' && (data.notes.length ? data.notes.map((n) => (
        <article key={n.id} className="inbox-item">
          <p className="meta">{n.helpful ? '👍 Helpful' : '👎 Not helpful'} · <a href={n.path} target="_blank" rel="noreferrer">{n.path}</a> · {when(n.createdAt)}</p>
          <p>{n.note}</p>
          <button className="btn btn-quiet" onClick={() => act('note', n.id, 'delete')}>Delete</button>
        </article>
      )) : <p>No written feedback yet.</p>)}
      {tab === 'votes' && (data.votes.length ? (
        <div className="table-wrap"><table><thead><tr><th>Page</th><th>Yes</th><th>No</th></tr></thead>
          <tbody>{data.votes.map((v) => <tr key={v.path}><td><a href={v.path} target="_blank" rel="noreferrer">{v.path}</a></td><td>{v.yes}</td><td>{v.no}</td></tr>)}</tbody></table></div>
      ) : <p>No votes yet.</p>)}
    </div>
  );
}
