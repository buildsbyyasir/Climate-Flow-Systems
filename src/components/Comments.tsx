'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type C = { id: string; name: string; body: string; createdAt: string; parentId?: string };

/** Moderated comments. Loads approved comments after the page renders, so it never blocks content. */
export function Comments({ path }: { path: string }) {
  const [items, setItems] = useState<C[]>([]);
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [msg, setMsg] = useState('');
  const [replyTo, setReplyTo] = useState<C | null>(null);
  const [startedAt] = useState(() => Date.now());

  useEffect(() => {
    fetch(`/api/comments?path=${encodeURIComponent(path)}`)
      .then((r) => (r.ok ? r.json() : { enabled: false }))
      .then((d) => { setEnabled(d.enabled !== false); setItems(d.comments ?? []); })
      .catch(() => setEnabled(false));
  }, [path]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus('sending');
    const res = await fetch('/api/comments', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path, name: fd.get('name'), email: fd.get('email'), body: fd.get('body'), website: fd.get('website'), elapsed: Date.now() - startedAt, parentId: replyTo?.id }),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok) { setStatus('sent'); setMsg('Thanks — your comment is waiting for moderation.'); (e.target as HTMLFormElement).reset(); setReplyTo(null); }
    else { setStatus('error'); setMsg(data.error ?? 'Could not send your comment. Please try again later.'); }
  }

  const top = items.filter((c) => !c.parentId);
  const replies = (id: string) => items.filter((c) => c.parentId === id);

  return (
    <section className="comments" aria-labelledby="comments-h">
      <h2 id="comments-h">Questions &amp; corrections</h2>
      {!enabled ? (
        <div className="ask">
          <p>Have a question about this topic, or spotted a figure that looks wrong? Send it to the editorial team. Corrections are checked against the cited sources and the page is updated.</p>
          <Link className="btn btn-quiet" href="/contact">Ask a question or report an error</Link>
        </div>
      ) : (
        <>
          {top.length === 0 && <p style={{ fontSize: 14, color: 'var(--muted)' }}>No comments yet. Ask a question about this topic.</p>}
          {top.map((c) => (
            <article className="comment" key={c.id}>
              <span className="who">{c.name}</span><time dateTime={c.createdAt}>{new Date(c.createdAt).toLocaleDateString('en-US')}</time>
              <p style={{ margin: '6px 0' }}>{c.body}</p>
              <button type="button" onClick={() => setReplyTo(c)} style={{ background: 'none', border: 0, color: 'var(--teal)', cursor: 'pointer', padding: 0, font: 'inherit', fontSize: 13 }}>Reply</button>
              {replies(c.id).map((r) => (
                <div className="comment" key={r.id} style={{ marginLeft: 24 }}><span className="who">{r.name}</span><time dateTime={r.createdAt}>{new Date(r.createdAt).toLocaleDateString('en-US')}</time><p style={{ margin: '6px 0' }}>{r.body}</p></div>
              ))}
            </article>
          ))}
          <form onSubmit={submit} style={{ marginTop: 16 }}>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)' }}>Comments are moderated before they appear. Your email is never published. See the <Link href="/privacy-policy">privacy policy</Link>.</p>
            {replyTo && <p style={{ margin: 0, fontSize: 14 }}>Replying to {replyTo.name} · <button type="button" onClick={() => setReplyTo(null)} style={{ background: 'none', border: 0, color: 'var(--teal)', cursor: 'pointer', padding: 0, font: 'inherit' }}>cancel</button></p>}
            <label className="field" htmlFor="c-body">Your comment<textarea id="c-body" name="body" rows={4} required minLength={10} maxLength={3000} /></label>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <label className="field" htmlFor="c-name" style={{ flex: '1 1 200px' }}>Name<input id="c-name" name="name" type="text" required maxLength={60} autoComplete="name" /></label>
              <label className="field" htmlFor="c-email" style={{ flex: '1 1 200px' }}>Email (not published)<input id="c-email" name="email" type="email" required maxLength={120} autoComplete="email" /></label>
            </div>
            <div className="hp" aria-hidden="true"><label htmlFor="c-website">Website</label><input id="c-website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
            <button className="btn" type="submit" disabled={status === 'sending'} style={{ justifySelf: 'start' }}>{status === 'sending' ? 'Sending…' : 'Submit for review'}</button>
            {msg && <p role="status" style={{ margin: 0, fontSize: 14 }}>{msg}</p>}
          </form>
        </>
      )}
    </section>
  );
}
