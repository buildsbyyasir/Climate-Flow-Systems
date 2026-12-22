import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CatIcon } from '@/components/MainNav';
import { Principles } from '@/components/Trust';
import { legalMeta } from '@/components/LegalView';
import { LEGAL } from '@/content/legal';
import { CATEGORY_META } from '@/lib/categoryMeta';
import { CATEGORIES, NAV_LABEL, pagesIn, publishedPages } from '@/lib/site';

export const metadata = legalMeta('about');

const sec = (h: string) => LEGAL.about.sections.find((s) => s.h === h)?.p ?? [];

/** Email addresses become mailto links. */
function withMail(text: string) {
  return text.split(/([\w.+-]+@[\w-]+\.[\w.]+\w)/).map((t, i) => (i % 2 ? <a key={i} href={`mailto:${t}`}>{t}</a> : t));
}

export default function About() {
  const pub = publishedPages();
  const calcs = pub.filter((p) => p.url.startsWith('/tools/')).length;
  const refs = pub.filter((p) => p.url.startsWith('/resources/')).length;
  const guides = pub.length - calcs - refs;
  const cats = CATEGORIES.map((c) => ({ c, n: pagesIn(c.slug).filter((p) => p.published).length })).filter((x) => x.n > 0);
  return (
    <div className="container about">
      <Breadcrumbs crumbs={[{ name: LEGAL.about.title, path: '/about' }]} />
      <h1 className="hub-title">{LEGAL.about.title}</h1>
      <p className="about-lead">{sec('Who we are')[0]}</p>
      <dl className="about-stats">
        <div><dt>Guides</dt><dd>{guides}</dd></div>
        <div><dt>Reference charts and tables</dt><dd>{refs}</dd></div>
        <div><dt>Calculators</dt><dd>{calcs}</dd></div>
        <div><dt>Topic areas</dt><dd>{cats.length}</dd></div>
      </dl>

      <h2 className="hub-h2">How we work</h2>
      <p className="about-p">{sec('How we work')[0]}</p>
      <Principles compact />

      <h2 className="hub-h2">What we cover</h2>
      <p className="about-p">{sec('What we publish')[0]}</p>
      <div className="grid3 about-cats">
        {cats.map(({ c, n }) => (
          <Link key={c.slug} href={`/${c.slug}`} className="card cat-tile">
            <CatIcon parts={CATEGORY_META[c.slug]?.icon ?? []} />
            <span><strong>{NAV_LABEL[c.slug] ?? c.name}</strong><span className="d">{CATEGORY_META[c.slug]?.blurb}</span><span className="n">{n} pages</span></span>
          </Link>
        ))}
      </div>

      <div className="about-two">
        <section>
          <h2 className="hub-h2">What we do not do</h2>
          <p className="about-p">{sec('What we do not do')[0]}</p>
        </section>
        <section>
          <h2 className="hub-h2">Who runs the site</h2>
          <p className="about-p">{withMail(sec('Who runs the site')[0])}</p>
          <p className="about-p">See also our <Link href="/editorial-policy">editorial policy</Link>, <Link href="/advertising-disclosure">advertising disclosure</Link> and <Link href="/contact">contact page</Link>.</p>
        </section>
      </div>
    </div>
  );
}
