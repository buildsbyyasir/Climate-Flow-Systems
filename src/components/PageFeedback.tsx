'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

type C = { id: string; name: string; body: string; createdAt: string; parentId?: string };
type Status = { kind: 'idle' | 'sending' | 'ok' | 'error'; text?: string };

async function post(url: string, body: object): Promise<Status> {
  const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).catch(() => null);
  const data = res ? await res.json().catch(() => ({})) : {};
  return res?.ok ? { kind: 'ok' } : { kind: 'error', text: data.error ?? 'We could not send this just now. Please try again later.' };
}

const fmtDate = (iso: string) => new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

/**
 * The feedback block at the foot of every page: a helpful/not helpful vote with an optional note, public
 * comments (moderated) and a private message to the editorial team. Rendered once in the root layout.
 */
export function PageFeedback() {
  const path = usePathname() || '/';
  if (path.startsWith('/admin')) return null;
  return <FeedbackBlock key={path} path={path} />;
}

function FeedbackBlock({ path }: { path: string }) {
  const [startedAt] = useState(() => Date.now());
  const [vote, setVote] = useState<boolean | null>(null);
  const [voteStatus, setVoteStatus] = useState<Status>({ kind: 'idle' });
  const [noteStatus, setNoteStatus] = useState<Status>({ kind: 'idle' });
  const [items, setItems] = useState<C[]>([]);
  const [open, setOpen] = useState(true);
  const [known, setKnown] = useState(true);
  const [mode, setMode] = useState<'public' | 'private'>('public');
  const [formStatus, setFormStatus] = useState<Status>({ kind: 'idle' });
  const [replyTo, setReplyTo] = useState<C | null>(null);
  const contact = path === '/contact';

  useEffect(() => {
    try { const v = localStorage.getItem(`cfs-vote:${path}`); if (v) setVote(v === 'yes'); } catch { /* storage blocked */ }
    fetch(`/api/comments?path=${encodeURIComponent(path)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d) { setOpen(d.open !== false); setKnown(d.known !== false); setItems(d.comments ?? []); if (d.open === false) setMode('private'); } })
      .catch(() => {});
  }, [path]);

  async function sendVote(helpful: boolean) {
    setVote(helpful);
    setVoteStatus({ kind: 'sending' });
    const s = await post('/api/feedback', { path, helpful });
    setVoteStatus(s);
    if (s.kind === 'ok') { try { localStorage.setItem(`cfs-vote:${path}`, helpful ? 'yes' : 'no'); } catch { /* ignore */ } }
  }

  async function sendNote(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setNoteStatus({ kind: 'sending' });
    const s = await post('/api/feedback', { path, helpful: vote ?? false, note: fd.get('note'), website: fd.get('website'), elapsed: Date.now() - startedAt });
    setNoteStatus(s.kind === 'ok' ? { kind: 'ok', text: 'Thank you. The editorial team reads every note.' } : s);
    if (s.kind === 'ok') (e.target as HTMLFormElement).reset();
  }

  async function sendForm(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const base = { path, name: fd.get('name'), email: fd.get('email'), website: fd.get('website'), elapsed: Date.now() - startedAt };
    setFormStatus({ kind: 'sending' });
    const s = mode === 'public'
      ? await post('/api/comments', { ...base, body: fd.get('body'), parentId: replyTo?.id })
      : await post('/api/messages', { ...base, body: fd.get('body'), subject: `Message from ${path}` });
    if (s.kind === 'ok') {
      setFormStatus({ kind: 'ok', text: mode === 'public' ? 'Thanks. Your comment will appear here after a quick review.' : 'Thanks. Your message went privately to the editorial team; we reply by email.' });
      form.reset(); setReplyTo(null);
    } else setFormStatus(s);
  }

  const top = items.filter((c) => !c.parentId);
  const replies = (id: string) => items.filter((c) => c.parentId === id);

  return (
    <section className="feedback container" aria-labelledby="fb-h">
      {known && <div className="fb-card">
        <div className="fb-vote">
          <h2 id="fb-h">Was this page helpful?</h2>
          <div className="fb-buttons" role="group" aria-label="Rate this page">
            <button type="button" className={`fb-btn${vote === true ? ' on' : ''}`} aria-pressed={vote === true} onClick={() => sendVote(true)} disabled={voteStatus.kind === 'sending'}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M7 10v11H3V10ZM7 10l4-8a3 3 0 0 1 3 3v4h5.6a2 2 0 0 1 2 2.3l-1.3 8A2 2 0 0 1 18.3 21H7" /></svg>Yes
            </button>
            <button type="button" className={`fb-btn${vote === false ? ' on' : ''}`} aria-pressed={vote === false} onClick={() => sendVote(false)} disabled={voteStatus.kind === 'sending'}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M17 14V3h4v11ZM17 14l-4 8a3 3 0 0 1-3-3v-4H4.4a2 2 0 0 1-2-2.3l1.3-8A2 2 0 0 1 5.7 3H17" /></svg>No
            </button>
          </div>
          {voteStatus.kind === 'error' && <p className="fb-msg err" role="status">{voteStatus.text}</p>}
        </div>
        {vote !== null && (
          noteStatus.kind === 'ok' ? <p className="fb-msg ok" role="status">{noteStatus.text}</p> : (
            <form className="fb-note" onSubmit={sendNote}>
              <label className="field" htmlFor="fb-note">{vote ? 'Thanks! What helped most, or what should we add?' : 'Sorry about that. What was missing, unclear or wrong?'} <span className="help">Optional. Not published.</span>
                <textarea id="fb-note" name="note" rows={3} maxLength={2000} minLength={5} required />
              </label>
              <Honeypot />
              <button className="btn btn-quiet" type="submit" disabled={noteStatus.kind === 'sending'}>{noteStatus.kind === 'sending' ? 'Sending…' : 'Send feedback'}</button>
              {noteStatus.kind === 'error' && <p className="fb-msg err" role="status">{noteStatus.text}</p>}
            </form>
          )
        )}
      </div>}

      {!contact && (
        <div className="fb-card fb-talk" id="comments">
          <h2>{open ? 'Comments & questions' : 'Send us a message'}</h2>
          {open && (top.length === 0
            ? <p className="fb-lead">No comments yet. Ask a question about this topic, share what worked for you, or point out anything that looks wrong.</p>
            : top.map((c) => (
              <article className="comment" key={c.id}>
                <span className="who">{c.name}</span><time dateTime={c.createdAt}>{fmtDate(c.createdAt)}</time>
                <p>{c.body}</p>
                <button type="button" className="linkish" onClick={() => { setReplyTo(c); setMode('public'); }}>Reply</button>
                {replies(c.id).map((r) => (
                  <div className="comment reply" key={r.id}><span className="who">{r.name}</span><time dateTime={r.createdAt}>{fmtDate(r.createdAt)}</time><p>{r.body}</p></div>
                ))}
              </article>
            )))}
          {!open && <p className="fb-lead">Questions, corrections or suggestions go straight to the editorial team. We reply by email.</p>}

          <form onSubmit={sendForm} className="fb-form">
            {open && (
              <fieldset className="fb-mode">
                <legend className="sr-only">How to send</legend>
                <label><input type="radio" name="mode" checked={mode === 'public'} onChange={() => setMode('public')} /> Post a public comment <span className="help">shown after review</span></label>
                <label><input type="radio" name="mode" checked={mode === 'private'} onChange={() => { setMode('private'); setReplyTo(null); }} /> Send a private message <span className="help">only the team sees it</span></label>
              </fieldset>
            )}
            {replyTo && <p className="fb-reply">Replying to {replyTo.name} · <button type="button" className="linkish" onClick={() => setReplyTo(null)}>cancel</button></p>}
            <label className="field" htmlFor="fb-body">{mode === 'public' ? 'Your comment' : 'Your message'}<textarea id="fb-body" name="body" rows={4} required minLength={10} maxLength={mode === 'public' ? 3000 : 4000} /></label>
            <div className="fb-row">
              <label className="field" htmlFor="fb-name">Name<input id="fb-name" name="name" type="text" required maxLength={60} autoComplete="name" /></label>
              <label className="field" htmlFor="fb-email">Email <span className="help">never published</span><input id="fb-email" name="email" type="email" required maxLength={120} autoComplete="email" /></label>
            </div>
            <Honeypot />
            <div className="fb-actions">
              <button className="btn" type="submit" disabled={formStatus.kind === 'sending'}>{formStatus.kind === 'sending' ? 'Sending…' : mode === 'public' ? 'Post comment' : 'Send message'}</button>
              <span className="fb-small">See our <Link href="/privacy-policy">privacy policy</Link>. Comments are moderated; personal details and advertising are removed.</span>
            </div>
            {formStatus.text && <p className={`fb-msg ${formStatus.kind === 'ok' ? 'ok' : 'err'}`} role="status">{formStatus.text}</p>}
          </form>
        </div>
      )}
    </section>
  );
}

function Honeypot() {
  return <div className="hp" aria-hidden="true"><label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>;
}

/** Contact page form: a private message with a topic. */
export function ContactForm() {
  const [startedAt] = useState(() => Date.now());
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus({ kind: 'sending' });
    const s = await post('/api/messages', { path: '/contact', name: fd.get('name'), email: fd.get('email'), subject: fd.get('subject'), body: `${fd.get('page') ? `Page: ${fd.get('page')}\n\n` : ''}${fd.get('body')}`, website: fd.get('website'), elapsed: Date.now() - startedAt });
    if (s.kind === 'ok') { setStatus({ kind: 'ok', text: 'Thank you. Your message reached the editorial team, and we reply by email.' }); form.reset(); } else setStatus(s);
  }
  return (
    <form className="fb-form contact-form" onSubmit={submit}>
      <div className="fb-row">
        <label className="field" htmlFor="cf-name">Name<input id="cf-name" name="name" type="text" required maxLength={60} autoComplete="name" /></label>
        <label className="field" htmlFor="cf-email">Email<input id="cf-email" name="email" type="email" required maxLength={120} autoComplete="email" /></label>
      </div>
      <label className="field" htmlFor="cf-subject">Topic
        <select id="cf-subject" name="subject" defaultValue="Question about a guide">
          <option>Question about a guide</option><option>Correction or error report</option><option>Calculator problem</option><option>Suggest a topic</option><option>Advertising or partnership</option><option>Privacy request</option><option>Other</option>
        </select>
      </label>
      <label className="field" htmlFor="cf-page">Page address <span className="help">optional</span><input id="cf-page" name="page" type="text" maxLength={200} placeholder="/indoor-air-quality/air-filters/merv-ratings" /></label>
      <label className="field" htmlFor="cf-body">Message<textarea id="cf-body" name="body" rows={6} required minLength={10} maxLength={4000} /></label>
      <Honeypot />
      <div className="fb-actions">
        <button className="btn" type="submit" disabled={status.kind === 'sending'}>{status.kind === 'sending' ? 'Sending…' : 'Send message'}</button>
        <span className="fb-small">Your message is private. See our <Link href="/privacy-policy">privacy policy</Link>.</span>
      </div>
      {status.text && <p className={`fb-msg ${status.kind === 'ok' ? 'ok' : 'err'}`} role="status">{status.text}</p>}
    </form>
  );
}
