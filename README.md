# ClimateFlowSystems.com

Next.js 15 (App Router) + TypeScript engineering knowledge site for HVAC, airflow, ventilation, IAQ and moisture control.

## Quick start
```bash
npm install
npm test          # calculator + content integrity tests (tsx)
npm run typecheck
npm run dev       # http://localhost:3000
npm run build && npm start
```

## Structure
| Path | Purpose |
| --- | --- |
| `src/data/inventory.json` | 150-page keyword-to-URL map generated from the client keyword workbook (7 categories, 30 subcategories) |
| `src/content/articles.ts`, `wave1a.ts`, `wave1b.ts` | Article content (typed blocks: headings, tables, formulas, diagrams, FAQs, references) |
| `src/content/resources.ts` | Reference charts (duct size chart is computed from the friction equation) |
| `src/content/legal.ts` | About, Contact, Privacy, Terms, Disclaimer, Advertising Disclosure, Editorial Policy — complete the `[BRACKETED]` owner facts |
| `src/lib/calc/formulas.ts` | Engineering formulas (pure, unit-tested) |
| `src/lib/calc/tools.ts` | 13 calculator definitions (inputs, compute, formula, example, assumptions, references) |
| `src/components/` | Header + mega menu, footer, article/tool templates, comments, ads, diagrams |
| `src/app/` | Routes: `/[category]/[sub]/[slug]`, `/tools/[slug]`, `/resources/[slug]`, legal pages, sitemap, robots, ads.txt, comments API |

**Publishing gate:** a page in the inventory is routed and listed in the sitemap only when content exists for its URL. Planned pages show as "coming soon" in hubs and menus and are never indexed. Hubs with no published pages are `noindex`.

## Environment variables (Vercel → Project → Settings → Environment Variables)
See `.env.example`. None are required for the site to build; ads and comments switch on when their variables are set.

| Variable | Needed for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap (`https://climateflowsystems.com`) |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | AdSense script, ad units, `/ads.txt` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact, About, Privacy pages |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Storage for comments, private messages and page feedback (Upstash via Vercel Marketplace) |
| `COMMENTS_ADMIN_TOKEN` (≥ 24 chars), `COMMENTS_IP_SALT` | Owner inbox at `/admin` (comments, messages, feedback), rate limiting |

Moderate: open `/admin` and enter `COMMENTS_ADMIN_TOKEN`, or use `GET /api/comments/moderate` and `POST {kind: "comment"|"message"|"note", id, action: "approve"|"delete"}` with `Authorization: Bearer $COMMENTS_ADMIN_TOKEN`.

## Ad placement rules (enforced in templates)
Labeled units only; never inside calculators, tables, navigation or step lists; reserved height to avoid layout shift; nothing renders until `NEXT_PUBLIC_ADSENSE_CLIENT` is set. Before applying to AdSense, configure Google's certified consent message (Privacy & messaging) for EEA/UK/Swiss visitors — the privacy policy already describes it.
