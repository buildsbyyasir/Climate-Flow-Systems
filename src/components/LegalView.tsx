import { Breadcrumbs } from './Breadcrumbs';
import { LEGAL } from '@/content/legal';
import { pageMeta } from '@/lib/seo';

export const legalMeta = (slug: keyof typeof LEGAL) => pageMeta({ title: LEGAL[slug].title, description: LEGAL[slug].description, path: `/${slug}` });

export function LegalView({ slug }: { slug: keyof typeof LEGAL }) {
  const page = LEGAL[slug];
  return (
    <div className="container" style={{ paddingBottom: 64 }}>
      <Breadcrumbs crumbs={[{ name: page.title, path: `/${slug}` }]} />
      <article className="prose" style={{ maxWidth: 780 }}>
        <h1>{page.title}</h1>
        {page.sections.map((s) => (
          <section key={s.h}><h2>{s.h}</h2>{s.p.map((p) => <p key={p}>{withMail(p)}</p>)}</section>
        ))}
      </article>
    </div>
  );
}

/** Email addresses in legal text become mailto links. */
function withMail(text: string) {
  const parts = text.split(/([\w.+-]+@[\w-]+\.[\w.]+\w)/);
  return parts.map((t, i) => (i % 2 ? <a key={i} href={`mailto:${t}`}>{t}</a> : t));
}
