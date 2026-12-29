# Work log

## 2026-12-23 — A-to-Z audit, wording, policy pages, feedback on every page (branch fix/site-audit-feedback)

- Checked on a local production build: 505 pages return 200 (plus the 404 page), one H1 each, unique titles and descriptions, 1,326 images and files all load, no duplicate ids. Header, mega menus, footer and every page type reviewed on the live site; all 448 page photos reviewed on contact sheets.
- Wording: no page says "illustrative", "illustration" or "placeholder" any more. Hero photo captions now describe what the photo shows (was "Illustrative image."); worked-example captions say "Worked example"/"Example". The word "sample" remains only in its technical sense (air, gas or water samples).
- Feedback on every page (`src/components/PageFeedback.tsx`, rendered once in the root layout): "Was this page helpful?" Yes/No with an optional note; public comments (moderated) on every real page except search and contact; a private-message option in the same form; a contact form on /contact. Old per-template Comments component removed.
- APIs: `/api/feedback`, `/api/messages`, `/api/comments` (open on hubs, index and policy pages too), `/api/comments/moderate` now returns comments, messages, notes and vote totals. Shared spam checks in `src/lib/spam.ts` (honeypot, time on page, link limit, per-IP rate limit). Owner inbox at `/admin` (noindex, blocked in robots.txt) using `COMMENTS_ADMIN_TOKEN`.
- Policy pages expanded: Contact (form, what to include, what we can help with), Terms, Disclaimer (health, calculators, costs, brands), Advertising Disclosure, Editorial Policy (writing process, computed vs published data, photos, AI tools), Privacy Policy (messages, feedback, retention).
- Home: alt texts no longer start with "Illustrative photo"; "Operating Cost Study" tag renamed "Operating Cost Math". Footer link "Contact & Feedback".
- Storage still needed: forms show on every page but save only once `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `COMMENTS_ADMIN_TOKEN` and `COMMENTS_IP_SALT` are set in Vercel (Upstash Redis free plan via the Vercel Marketplace).
- Checks: typecheck, lint, 75 tests, build pass; all form APIs tested against a local Redis-compatible store (post, reject, rate limit, approve, delete, inbox).

## 2026-12-22 — Tier 2 sections added to 12 existing pages

- Sections added or renamed on 11 page files (heat vs temperature, space heater buying guide, heater for large rooms, ideal gas law, positive displacement pumps, wet-bulb temperature, heat exchanger types, humidifier buying guide, refrigeration cycle, ideal indoor humidity, superheat and subcooling). Power-outage keywords assigned to the portable gas heater page, which already answers them.
- Keyword coverage after all Tier 2 work: keywords with no page coverage fell from 661 (before Tier 1) to 558.
- Checks: 68 tests pass, typecheck 0 errors, lint clean, 409 pages return 200, 0 broken links.

## 2026-12-22 — Batch 40: final 8 Tier 2 keyword-gap pages

- New pages: commercial boilers, radiant tube heaters, personal air purifiers, warehouse cooling, industrial air purifiers, sound pressure level, tank volume, air density. Each has 1,800+ words, a hero photo (FLUX 3.1, captioned "Illustrative image."), bar or process diagrams, callouts, tables, FAQs and named references. Computed values are labeled.
- Sources include DOE commercial packaged boiler standards (88 FR 64351), ASME BPVC I and IV, ASME CSD-1, NFPA 85, ANSI Z83.19 and Z83.20, Infrared Heater Safety Council, peer-reviewed wearable purifier studies, Hong Kong Consumer Council, CARB air cleaner regulation, OSHA proposed heat rule and 2026 NEP, ASHRAE 55, OSHA 1910.1000/1026/1053/95, ACGIH Industrial Ventilation, AHRI 270, HVI 915, ENERGY STAR fan criteria, ISO 2533 standard atmosphere, CoolProp.
- Older pages: 19 now link to the new ones. Tier 2 new-page list is now complete; remaining Tier 2 work is the 12 section additions to existing pages.
- Checks on a local production build: 68 tests pass, typecheck 0 errors, lint clean, 409 pages return 200, 0 broken links.
- Not changed: DNS, domain cutover and indexing (still noindex unless ALLOW_INDEXING=1). Email still cannot receive mail (null MX).

## 2026-12-22 — Batch 39: 10 more Tier 2 keyword-gap pages

- New pages: waste oil heaters, RV HVAC, cove heaters, crawl space heaters, water heater earthquake straps, boiler pressure reducing valves, boiler zone valves, balancing valves, glycol antifreeze, pipe flange sizes. Each has 1,800+ words, a hero photo (FLUX 3.1, captioned "Illustrative image."), bar or process diagrams, callouts, tables, FAQs and named references. Computed values are labeled.
- Sources include 40 CFR 279, UL 296A, NFPA 31, manufacturer manuals and spec sheets (EnergyLogic, EconoHeat, Lanair, Advent, Furrion, King, Marley/Qmark, Indeeco, Watts, Bell & Gossett, Taco, Resideo/Honeywell), Cummins and Camping World RV power data, IRC R408.3 and M1305.1.4, IPC 305.4 and 608, NEC 210.8 and Article 424, CPC 507.2, CCR Title 25 §4100, DSA bracing guidelines, ASHRAE 55 and 111, CoolProp glycol data, ASME B16.5.
- Older pages: 22 now link to the new ones.
- Checks on a local production build: 68 tests pass, typecheck 0 errors, lint clean, 401 pages return 200, 0 broken links.
- Not changed: DNS, domain cutover and indexing (still noindex unless ALLOW_INDEXING=1). Email still cannot receive mail (null MX).

## 2026-12-22 — Batch 38: 10 more Tier 2 keyword-gap pages

- New pages: portable gas heaters, basement insulation, car air purifiers, atmospheric water generators, radiant heat panels, commercial dehumidifiers, hot water recirculation pumps, hoop stress, Manning’s equation, types of pipes. Each has 1,800+ words, a hero photo (FLUX 3.1, captioned "Illustrative image."), bar or process diagrams, callouts, tables, FAQs and named references. Computed values are labeled.
- Sources include NFPA 54 and 58, ANSI Z21.11.2, IFGC, CPSC, CDC, IECC and IRC, DOE Building America, EPA (air cleaners, ozone generators, atmospheric water generation brief), CARB, ASHRAE 55 and Handbook, NREL, IICRC S500 factors, AHAM DH-1, DOE dehumidifier test procedure, ASME B31.3 and BPVC VIII, ASTM pipe standards, Copper Tube Handbook, PPI, Chow and USGS roughness data, FHWA HDS-5 and HEC-22.
- Older pages: 15 now link to the new ones; garage heater section renamed to cover natural gas and LP heaters.
- Mobile fix (all articles): the Key takeaways and "On this page" headings no longer pick up the large mobile article-heading size and top margin, and wrapped table-of-contents entries keep their number on the first line.
- Checks on a local production build: 68 tests pass, typecheck 0 errors, lint clean, 391 pages return 200, 0 broken links.
- Not changed: DNS, domain cutover and indexing (still noindex unless ALLOW_INDEXING=1). Email still cannot receive mail (null MX).

## 2026-12-22 — Batch 37: first 10 Tier 2 keyword-gap pages

- Tier 2 list rechecked against existing page keyword assignments: 39 topics become new pages, 13 become sections in existing pages (to avoid two pages competing for one search).
- New pages: states of matter, freezing point of water, boiling point of water, room temperature, new HVAC system cost, dehumidifier drain hose, R-600a refrigerant, ceramic space heaters, humidifier filter replacement, why warm air rises. Each has 1,800+ words, a hero photo (FLUX 3.1, captioned "Illustrative image."), bar or process diagrams, callouts, tables, FAQs and named references. Computed values are labeled.
- Sources include IAPWS/CoolProp, NIST, NOAA, USDA FSIS, WHO, IUPAC, ISO, USP, ASHRAE 55, EPA SNAP and Technology Transitions rules, IMC 307, NFPA 2026 heating fire data, EPA humidifier guidance and manufacturer manuals (GE, Haier, Hisense, Honeywell, AprilAire, Carrier, Frigidaire, Danby, Murata).
- Water heater troubleshooting page: relief-valve section now uses "TPR valve" wording.
- Checks on a local production build: 68 tests pass, typecheck 0 errors, lint clean, 381 pages return 200, 0 broken links.
- Not changed: DNS, domain cutover and indexing (still noindex unless ALLOW_INDEXING=1). Email still cannot receive mail (null MX).

## 2026-12-22 — Batch 36: 13 Tier 1 keyword-gap pages

- New pages (each 1,800+ words, a hero photo, at least one bar or process diagram, highlight callouts, tables, FAQs and named references): water heater not working, tankless maintenance, heat pump vs tankless water heater, furnace leaking water, energy-efficient air conditioners, AC without an outdoor unit, blower motor replacement cost, AC compressor replacement cost, air purifiers for odors, pleated vs fiberglass filters, lower heating and cooling bills, furnace size, ionization vs photoelectric smoke alarms.
- Sources are public documents (DOE, ENERGY STAR, EPA, NIST, NFPA 72, UL 217, ACCA Manual S, IMC, USGS, manufacturer manuals) and 2026 published cost guides; computed numbers are labeled "Computed". No physical product testing is claimed. Photos are FLUX 3.1 illustrations captioned "Illustrative image."
- Registered in the inventory (batch 36), sitemap, hubs and A–Z guide; contextual link anchors added; 18 older pages now link to the new ones.
- Keyword ownership: "energy efficient air conditioner" moved to the new AC page (the ratings page now targets "energy efficient heating systems"); the lower-bills page targets "how to save on electric bill" because the savings calculator already owns "how to save money on utilities".
- Checks on a local production build: 68 tests pass, typecheck 0 errors, lint clean, 371 pages return 200, 0 broken links, no empty table cells.
- Not changed: DNS, domain cutover and indexing (still noindex unless ALLOW_INDEXING=1). Email at contact@climateflowsystems.com still cannot receive mail (null MX).

## 2026-12-22 — A-to-Z site audit and fixes

Checked on a local production build: 332 sitemap URLs, all 200; 0 broken internal links or images; every page has one H1, a unique title (≤ 65 characters) and description (70–165), a canonical, og:image and twitter:image; every guide, resource and calculator has a hero image, a diagram and 1,800+ words.

- SEO: brand suffix added to titles only when it fits; Open Graph and Twitter images (page hero, or a default 1200×630 image); `image` in TechArticle; per-page `lastModified` in the sitemap; CollectionPage + ItemList schema on hubs, /tools and /resources.
- Internal links: contextual links in body paragraphs (one per paragraph, up to 12 per page, preferring less-linked pages) from `src/content/anchors.ts`; a "More in this section" box on every guide and calculator. Lowest inbound link count went from 2 to 4.
- Design: category and section hubs rebuilt with unique intros, image cards, stats and "Start here" picks; removed "coming soon/planned" wording and the "Maintenances" plural bug; home page gained topic grid, latest guides, popular calculators and library sections; library and calculator indexes grouped with images; 404 page with search; responsive hero images (800 px variant).
- Content: new range hood guide (page 282); keyword-gap sections on VOCs (HCHO), refrigerants (R-600a, R-290), dehumidifiers (industrial), fluid mechanics (drag, Stokes settling), bath fans (lights and heaters), furnaces (forced air); unit converter gained gpm, L/min and cfs. See docs/competitor-gaps.md.
- Not changed: DNS, domain cutover and indexing (still noindex unless ALLOW_INDEXING=1).

## 2026-12-21 — original photography
- 65 original images generated with FLUX 3.1 (bfl/flux-3.1-image) via Vercel AI Gateway, ~$0.0225 each (~$1.75 incl. redos): 7 homepage photos + one hero photo for each of the 35 articles and 23 calculators. Each was reviewed for technical accuracy; ones showing wrong equipment (inverted capture hood, boiler-like furnace, belt drive in a residential furnace, full-height "crawl space") were regenerated.
- Gemini image models were requested but Vercel classes them as language models, so the image tool cannot return them; FLUX 3.1 was chosen by the owner as the cheaper alternative.
- `src/content/images.ts` maps every page to its photo; a unit test fails if any article lacks one or a file is missing. All captions say "Illustrative image."
- Mega menu rebuilt (category icon, scope line, published links only); header utility icons; article and tool templates carry the hero photo.

## 2026-12-21 — design correction
- Owner flagged the site as generic. Compared against the reference screenshot and corrected: full-bleed section bug, collapsed home icon, header icons, search field, nav sizing (fits at 1280/1366/1440 px), hero with photo, trending cards with photos, photo comparison cards with pill tags, matrix card on gray band, stacked-fraction formulas, page tone, radii, shadows, footer grid.
- Reference wording that claimed field testing or peer review by licensed engineers, and the reference's placeholder matrix numbers, were not copied; ASHRAE 52.2 minimums are used.
- **Photos are interim** crops of the reference (`public/img/photos/README.md`). Original images blocked: Vercel AI Gateway requires a credit card on file before it releases its free credit.

## 2026-12-20 (session 2)

### Done and verified in this session
- **First real build.** `npm install`, `npm test` (64/64), `tsc --noEmit`, ESLint (via `next build`) and `next build` all pass. 114 static pages generated.
- **Build fix:** `next/font/google` failed when Google Fonts was unreachable. Inter (SIL OFL 1.1) is now self-hosted from `src/fonts/` via `next/font/local`; no external request at build or run time.
- **Wave 2A published (9 pages):** air-source heat pump guide, what is a BTU, how central AC works, aux vs emergency heat, CO vs CO₂, TXV expansion valve, do air purifiers work, ozone generators, MERV 8 vs 11 vs 13. Exposure limits, ENERGY STAR cold-climate criteria, EPA ozone position and AHAM CADR rule checked against primary sources on 2026-12-20 (listed in each page's references).
- **Local QA crawl** (`next start`, every internal link followed): 110 pages → 200, each with one H1, title, canonical and meta description; unknown URL → 404; sitemap lists 103 URLs; robots.txt blocks all crawling until `ALLOW_INDEXING=1` (intentional for previews).
- **Comments API without storage** returns 503 "not configured" (no fake success).
- **GitHub:** repository `buildsbyyasir/Climate-Flow-Systems` is connected; work is pushed to the `develop` branch. `main` stays the production branch.

### Published totals
35 articles + 2 reference charts + 23 tools = 60 content pages (plus hubs and legal pages).

### Vercel (stage 1)
- Project `climateflowsystems` created and linked to the GitHub repo after the owner connected GitHub in Vercel. Node pinned to 22.x (project setting and `package.json` engines).
- Deployment `dpl_H9gcVBZvmZMZ83d3CP3SXf5ifn19` from `develop` @ dfba207: build clean, 114 static pages. It was created with target "production", but only on `*.vercel.app` aliases — no custom domain attached.
- Live checks (via Vercel's authenticated fetch; the deployment is behind Vercel Authentication): homepage, CFM calculator, MERV 8 vs 11 vs 13, search → 200 with one H1, title, canonical; unknown URL → 404; sitemap 103 URLs; robots.txt disallows all and pages carry `noindex` (intended until launch); comments API → 503 "not configured".

### Blocked
- **Hostinger DNS:** untouched. Changes wait until the preview passes testing and the owner authorizes the cutover.
- **Comments storage:** needs Upstash Redis variables in Vercel (see README).
- **Real photos:** only crops of the reference screenshot exist; high-resolution originals needed.

### Remaining content (150 planned pages)
Cost guides and product/brand reviews need dated, sourced prices and manufacturer data before writing. Next technical pages by priority: dust collection systems, whole-house dehumidifier, energy recovery ventilator, whole-house humidifier, air handler, activated carbon filter, AC maintenance, coil cleaning.

## 2026-12-20 (session 1)
- Keyword classification: 2,179 keywords → 1,640 mapped to 150 pages, 539 excluded with reasons (workbook delivered).
- Competitor and content-gap report (Claude doc).
- Reference-matched design: homepage, mega menu, article and calculator templates (design canvas).
- 13 calculators with formulas, examples, assumptions; unit tests.
- 20 articles + 2 reference charts + 23 tools.
- Plan expanded to 208 content pages (150 from keywords + 58 from gap research).
- Templates, SEO, structured data, comments with moderation, AdSense-ready slots, legal pages.

## 2026-12-21 — Content standard complete for all published guides
- All 34 published guides now have ≥1,800 words (range 1,804–1,995; 62k words total), at least one diagram, a Key takeaways box, and headline callouts.
- `src/lib/legacy-short.json` is empty; the test suite now fails any guide below the standard.
- Competitor gap checks for every expanded guide are logged in `docs/competitor-gaps.md`.
- Next: the 150 planned pages in `src/data/pages-*.json` (each needs research, ≥1,800 words, diagram, takeaways and a FLUX photo).

## 2026-12-22 — Keyword-gap List A (15 pages, batches 30–31)
- New pages: basement waterproofing, mini-split size chart, crawl space vapor barrier, heat tape, drain pans, radiant manifolds, atmospheric pressure, R-value chart, medical-grade air purifiers, HEPA vacuums, gas sediment traps, flooded basement cleanup, crawl space dehumidifiers, do plants purify air, pressure-enthalpy diagram.
- Each page: 1,860+ words by the site counter, at least one diagram (process, bars or the new computed P-h SVG), key takeaways, colored callouts, FAQs, references and a FLUX photo with responsive sizes.
- Computed data (CoolProp, IFGC Eq. 4-1, psychrometrics) is labeled as computed on every table and chart.
- Inventory volumes and KD taken from the cleaned keyword file; overlapping keywords removed from older pages; encapsulation page refocused.
- Not done (not authorized): domain cutover, DNS changes, ALLOW_INDEXING.

## 2026-12-22 — Keyword-gap List B (10 pages, batches 32–33)
- New pages: does hot water freeze faster, heater for a large room, solar insolation, battery and non-electric heaters, HVAC service valves, Clausius–Clapeyron equation, power vent vs direct vent water heaters, central air installation cost, thermocouples, anemometers. Plus an RTU section and FAQ on the packaged-unit page.
- Each page: 1,820+ words by the site counter (2,085–2,352 rendered), diagram or chart, takeaways, callouts, FAQs, references, FLUX photo with responsive sizes.
- Inventory volumes and KD from the cleaned keyword file; overlaps removed from two older pages.

## 2026-12-22 — Section upgrades on existing pages (batch 34, no new URLs)
- AC tonnage: installed cost by size (Fixr and PickHVAC 2026 ranges), computed cost per ton, cost drivers, FAQ.
- Air filter sizes: six more sizes in the chart, 4-inch depth range corrected to 3.625–3.75 in, computed filter size by system tonnage, FAQ.
- Ideal gas law: universal gas constant R in ten unit sets (computed from the exact SI value), specific gas constants for air, refrigerants and fuel gases (CoolProp), compressibility check, FAQ.
- Temperature conversion: kelvin to °F/°C table and "room temperature" definitions (SATP, USP, WHO, Manual J), FAQ.
- Latent heat: heat of fusion section with units, ice storage and frost examples.
- Mold in the house: mold foggers section (EPA guidance) and two FAQs.
- CO vs CO2: formula heading and molecule facts, CO2 blood test note (MedlinePlus).
- AC blowing warm air: "hot air" wording in title and a start-up FAQ. Dehumidifier for mold: mildew smell FAQ.

## 2026-12-22 — Full-site QA and component redesign
- Checked all 357 sitemap pages plus legal, search and 404: status codes, internal links, anchors, duplicate ids, meta/OG/canonical, JSON-LD, heading order, images, text artifacts; browser sweep at 390 px for horizontal overflow, console errors, failed requests and broken images; Lighthouse on four page types.
- Fixed: JSON-LD headlines over 110 characters (now the SEO title), 18 empty table cells and 6 blank header cells, 15 duplicate H2 headings, brand link accessible name, sources missing from five reference lists, mobile tap targets on footer/TOC/sidebar/breadcrumb links, 404 page padding on phones, closed-comments dead end replaced with a questions & corrections box.
- Redesigned: equation panels (calculation-pad grid, math type, real subscripts and superscripts), Computed / Published data tags on table and chart captions, sticky first column for wide tables on phones, FAQ accordion, two-column table of contents, numbered references, dollar and percent formatting in bar charts, search results page (thumbnails, count, ranking by title and phrase) and 404 page (guide cards).
- Owner details filled (Dec 22): engineering-team description on About, contact@climateflowsystems.com on About/Contact/Privacy (mailto links), no public address; Terms governing-law placeholder removed. Note: the domain currently has a null MX record and no mail service, so this address cannot receive mail until email is set up.

## 2026-12-22 — Second A-to-Z pass
- Calculators: all 23 tools run with defaults, every select option and edge values (0, negative, tiny, huge, empty) — 474 runs. Fixed: static pressure showed "NaN%" without a rated ESP; dew point and psychrometric calculators now reject temperatures outside −40 to 122 °F and elevations above 15,000 ft; return grille size list sorted by area (20 × 12 now matches the worked example); BTU calculator example now matches its default inputs.
- Content scan: tax credit, refrigerant rule, SEER2 minimum, humidity and airflow statements checked across all pages. Fixed three pages that still implied federal tax credits were available (25C ended for property placed in service after 2025).
- Layout: browser sweeps at 390, 820 and 1280 px — no overflow, console errors, failed requests or broken images. Menu, mega menu, skip link, keyboard focus, FAQ keyboard toggle, header search and calculator updates tested. Fixed: clicking beside the open mega menu did not close it.
- Design: hub section cards no longer repeat the Start-here photo; calculator cards show their formula typeset on a ruled strip; home "Latest" now lists the newest published guides.

## 2026-12-22 — Final A-to-Z pass (chrome, templates, missing pieces)
- Navigation: category bar now stays pinned while scrolling (desktop and phone), anchored headings land below it, the open phone menu scrolls on its own, and the phone menu gained Search and All guides A–Z.
- Added: back-to-top button on long pages; "Keep reading" cards at the end of every guide (three more pages the sidebar does not already show); table of contents on calculator pages; "How every guide is built" band on the home page; new All guides A–Z index (/guides, in the sitemap and footer); site-information sidebar on policy pages; apple-touch icon and web manifest; print layout that keeps the article, tables, formulas and FAQ answers and drops navigation and ads.
- Redesigned: About page (lead, live counts of guides/charts/calculators/topics, how-we-work cards, topic tiles, who runs the site); two-column contents lists now read down each column; footer lists the most-searched comparisons and guides.
- Accessibility: links inside running text are underlined (Lighthouse accessibility 100 on home, About, policy, search, guide, calculator and index pages).
- Regression: 68 tests, typecheck, lint, build; 358 sitemap pages 200 with no broken links; browser sweeps at 390/820/1280 px with no overflow, console errors, failed requests or broken images; menu, search, FAQ, calculator and anchor tests pass.

## 2026-12-22 — Deep review of all 358 pages (content accuracy and consistency)
- Profiled every guide and calculator page (words, references, FAQs, callouts, tables, paragraph length, readability) and read every page's key takeaways against each other and against current sources.
- Added computed or diagnostic tables to the eight guides that had none (fan laws, velocity pressure, degree days, heat pump balance point, blower door test, bathroom dehumidifier, heat pump not heating, dehumidifier not collecting water) and callouts to the five that had none (basement moisture, what is HVAC, HEPA filter, pipe volume and Darcy–Weisbach calculator guides).
- Long opening paragraphs (over 110 words) now split into two; one long oil-furnace paragraph split; British spellings changed to US spelling (meters, labeled, reanalyzed, millimeters).
- Corrected: dehumidifier pint-rating conversion now matches ENERGY STAR's table everywhere (70 → 40–45, 50 → 30, 30 → 20 pints, with manufacturer figures labeled); thermal conductivity factor 1 Btu/h·ft·°F = 1.731 W/m·K (was 1.728); DOAS outdoor-air load recomputed with consistent dry-air mass flow (63,700 Btu/h, 5.3 tons; office example 54,200 Btu/h); 95% AFUE furnace rule status aligned on every page (still in place; delay petition; Supreme Court sent the case back in June 2026); duct insulation stated by code edition (2024 IECC R-8 outside conditioned space, earlier editions R-6 outside attics); IECC air-tightness zones 0–2; 25D credit ended for expenditures made after 2025; NFPA space heater figures include heating stoves as the report does.
- Checked and left unchanged: engineering constants across pages (3,412; 3.517; 1.08/0.68/4.5; 500; 249 Pa; 5.678; 0.075), computed examples (orifice, NPSH, Carnot, R-410A cycle, steam, Reynolds, Moody, combustion), refrigerant, tax-credit and PM2.5 statements, keyword fit of titles, image reuse and alt text, near-duplicate paragraphs.
- Regression: 68 tests, typecheck, lint, build; 358 sitemap pages 200 with no broken links; new tables and charts checked on desktop and phone.
- Still open (not authorized): domain cutover, DNS changes, ALLOW_INDEXING. Contact email has no mailbox yet (owner will set it up later).

## 2026-12-22 — Batch 41 (December 2026 keyword plan, batch 1 of 9)
- Plan: the two December keyword files were merged (4,773 unique keywords; about 3,000 usable for an informational site). Keywords already owned by an existing page go to heading and section upgrades; 90 new topics with no existing page were planned, each with a unique primary keyword (inventory file pages-5.json).
- New sections: Ventilation › Fans (/ventilation/fans) and Indoor Air Quality › Outdoor Air & the AQI (/indoor-air-quality/outdoor-air), with hub copy and menu entries.
- New pages (10, each 1,800+ words with diagrams, callouts, FAQs and references): vent covers; oscillating/pedestal fans; tower fans; window fans; industrial fans; R-134a refrigerant (computed PT chart); building automation systems (BAS/BMS); portable AC and spot cooler rental; portable swamp coolers (computed outlet temperatures and water use); Air Quality Index (2024 breakpoints, worked examples).
- Sources checked this batch: LBNL register-closing study; DOE Energy Saver (fans, evaporative coolers); EPA/CDC extreme-heat fan guidance; CARB/CBE elevated air speed research; EPA AQI technical assistance document (2024, updated 2026) and 2024 PM fact sheet; EPA SNAP and Technology Transitions sector restrictions (incl. the 2026 reconsideration rule) and Section 608/609 small-can rules; PNNL re-tuning studies; ASHRAE 135/ISO 16484-5; AMCA fan-efficiency code update (DOE fan standards withdrawn, coverage withdrawal proposed); OSHA 1910.212(a)(5); EIA 2026 residential price; rental fleet listings and 2026 rental cost guides (labeled as such).
- Images: 10 new FLUX images showing equipment in use (airflow, open rotor, gauges on a car AC, BAS panel, spot cooler venting, wet evaporative pad, AQI monitoring station), with responsive copies; labeled illustrative on pages.
- Links: anchors for the 10 pages; 28 older pages now link to them.
- Regression: 68 tests, typecheck, lint, build; 421 sitemap pages 200 with no broken links; QA sweep clean for the new pages.

## 2026-12-22 — Batch 42 (December 2026 keyword plan, batch 2 of 9)
- New section: HVAC Equipment › Commercial Refrigeration (/hvac-equipment/refrigeration), with hub copy and menu entry.
- New pages (10, each 1,800+ words with diagrams, callouts, FAQs and references): AC manifold gauge sets (computed R-410A, R-32 and R-134a saturation pressures); HVAC temperature sensors (thermistor curve, IEC 60751 RTD values and tolerances, lead-resistance error); condenser fan motors (capacitor tolerance, testing, replacement, ECM); walk-in coolers and freezers (DOE definition and standards, FDA Food Code temperatures, computed transmission loads, inside-release rules); outdoor fans; bedroom fans; window AC not cooling (ENERGY STAR sizing chart); smog and photochemical smog (EPA trends and ozone standard history); types of air pollutants (primary/secondary, criteria pollutants with NAAQS, 188 hazardous air pollutants); density formula and units (Engineering Library, computed water and air densities).
- Sources checked this batch: 10 CFR 431 walk-in rules and the 2024 final rule; FDA Food Code; WAC 296-800-31067 and Cal. Title 8 §3249; ENERGY STAR room AC sizing and ceiling fan guidance; Hoffmann and Miller mosquito/wind studies; EPA NAAQS table, Air Trends national summary, HAP list and 1-bromopropane addition; National Academies on the 1952 London smog; SAE J2196 hose ratings; IEC 60751; NIST SP 811 conversion factors; EIA 2026 residential price. Property values computed with CoolProp and labeled as computed.
- Images: 10 new FLUX images showing work in progress (gauges on a running condenser, duct sensor with a meter on its leads, capacitor test on an open condenser, operating walk-in freezer, patio and bedroom fans running, iced window AC on a bench, ozone monitor over smog, air monitoring station, density measurement on a balance), with responsive copies.
- Links: anchors for the 10 pages; 25 older pages now link to them.
- Regression: 68 tests, typecheck, lint, build; 432 sitemap pages 200 with no broken links; QA sweep shows only the known text-extraction baseline on the new pages.

## 2026-12-22 — Batch 43 (December 2026 keyword plan, batch 3 of 9)
- New pages (10, each 1,800+ words with diagrams, callouts, FAQs and references): 20 inch box fans; industrial ceiling fans and HVLS fans (DOE large-diameter CFEI rule, NFPA 13 sprinkler coordination); high velocity fans and air circulators; energy-efficient ceiling fans (computed DOE, ENERGY STAR and Most Efficient minimums); garage ventilation systems (Health Canada garage exhaust study, IRC R302.5, IMC 404); air movers and floor drying fans (IICRC S500 counts, circuit loads); axial vs centrifugal fans (DOE/AMCA sourcebook data); do fans cool a room (fan heat, evaporative outlet temperatures, ice math); mini and portable fans (battery runtime, CPSC recalls, FAA rules); floor and HVAC registers (Hart & Cooley airflow, throw and pressure data).
- Anchor changes: “HVLS fan(s)” now point to the HVLS page instead of warehouse cooling; “box fan” now points to the box fan page instead of the Corsi–Rosenthal box.
- Sources checked this batch: DOE ceiling fan standards (2017 final rule, 2021 Energy Act rule, 2025 withdrawal announcement), ENERGY STAR ceiling fan criteria v4.1 and Most Efficient 2024–2025, NFPA 13 HVLS provisions with NFSA and FM Global research, OSHA 1910.212(a)(5), UC Berkeley CBE fans guidebook, CDC heat guidance, Jay et al. 2015, Health Canada garage study, PNNL BASC and NREL SWS garage fan specs, IRC R302.5 via building departments, IMC 404, IICRC S500 worksheet, EPA mold guidance, DOE/AMCA fan sourcebook, CPSC recall notices, FAA PackSafe, Hart & Cooley and Metal-Fab register data.
- Images: 10 new FLUX images of equipment in action (box fan exhausting through a window, HVLS fan moving streamers, drum fan jet, anemometer under a ceiling fan, garage exhaust fan, air movers drying a basement, centrifugal vs axial fans with smoke, ice and fan, battery fans on a USB meter, measuring a register boot); two regenerated for a garbled logo and an odd sink.
- Links: anchors for the 10 pages; 26 older pages now link to them.
- Regression: 68 tests, typecheck, lint, build; 442 sitemap pages 200 with no broken links; QA shows only the known text-extraction baseline on the new pages.

## 2026-12-23 — Batch 44 (December 2026 keyword plan, batch 4 of 9)
- New pages (10, each 1,800+ words with diagrams, callouts, FAQs and references): air admittance valves (ICC CodeNotes IPC/IRC rules, ASSE 1050/1051, one manufacturer’s DFU ratings); air curtains (AMCA 220, ASHRAE 90.1-2019, Washington and California vestibule exceptions, FDA Food Code insect control); commercial kitchen exhaust hoods (IMC unlisted-hood cfm per foot, WA/CA energy-code maximums, NFPA 96 inspection schedule, NFPA 17A suppression service); ventless and ductless bathroom fans (IRC no-recirculation rule, computed moisture removal); bathroom exhaust fans with heaters (manufacturer circuit requirements, computed amps and running cost); roof vent installation (IRC R806 net free area math, ridge, box and soffit steps from manufacturer instructions, PNNL position on power vents); R-404A (computed PT chart, EPA GWP table, May 2026 interim 1,400 limit, R-448A/R-449A); R-407C (computed bubble/dew PT chart and glide, computed R-22 comparison at mean temperatures, retrofit steps); R-32 vs R-454B (computed pressures and cooling/heating cycles, UL 60335-2-40 detection rules, brands, 2025 R-454B shortage); HFC refrigerants (AIM Act schedule, sector GWP limits, 2024 ER&R leak repair thresholds).
- Fixed on an existing page: the AC freon page’s R-410A table cell now reflects EPA’s May 2026 rule (equipment made or imported before January 1, 2025 can still be installed).
- Sources checked this batch: ICC CodeNotes on AAVs (2018 and 2021), ICC-ES PMG-1025, Washington UPC amendment 913, ACHR News on ASHRAE 90.1-2019 air curtains, WAC 51-11C, California Energy Commission vestibule rules, FDA Food Code 6-202.15, IMC 506/507 and CMC exhaust tables, NFPA 96 Table 11.4, Minnesota Department of Health and Alaska Fire Marshal suppression guidance, IRC R303/M1505, PNNL BASC bath fans and attic fans, Broan-NuTone and Panasonic specs, JLC circuit article, Owens Corning and GAF ridge vent instructions, EPA Technology Transitions tables and May 2026 rule summary, EPA ER&R leak repair fact sheet (January 2026), ICC ER&R summary, ACHR News A2L reports, Lennox, Trane RDS literature, UL on UL 60335-2-40, IIR on the R-454B shortage. Pressures and cycle values computed with CoolProp.
- Unverified details removed during review: an AAV installation angle, plenum prohibition and island-vent height; extra DFU rows; an air curtain service life; a state food-guide claim; one ridge vent slot width; an R-22 to R-407C charge percentage; two city code citations.
- Images: 10 new FLUX images of work in progress (AAV above a sink trap, fog showing an air curtain splitting at the floor, smoke captured by a kitchen hood, steam in a windowless bathroom, fan heater wiring, ridge vent over a cut slot, frost on a freezer suction line, liquid charging from an inverted cylinder on a scale, leak checking a new heat pump line set, a refrigerant reclamation skid); eight regenerations in all (18 images, $0.41) for a wrong pipe layout, an odd fan, an oversized roof opening, garbled tool and glove text, or awkward scenes.
- Links: anchors for the 10 pages; 27 older pages now link to them.
- Regression: 68 tests, typecheck, lint, build; 452 sitemap pages 200 with no broken links; QA shows only the known text-extraction baseline on the new pages; every primary and supporting keyword appears on its page.

## 2026-12-23 — Batch 45 (December 2026 keyword plan, batch 5 of 9)
- New pages (10, each 1,800+ words with diagrams, callouts, FAQs and references): ozone layer depletion and refrigerants (EPA altitude and UV facts, R-12 data, 2022 Scientific Assessment recovery dates, NASA/NOAA 2025 and 2026 ozone hole sizes); refrigerant leak detectors (detector types, EN 14624 and SAE sensitivity, EPA leak inspection definitions and ER&R thresholds, computed leak-rate conversions); commercial refrigeration (FDA cold holding and cooling rules, CBECS 2012 end-use data with computed 71% refrigeration share, EPA 2026 interim limits); blast chillers (FDA two-stage cooling, UK 90-minute cook-chill guidance, computed heat loads); commercial ice machines (AHRI 810 conditions, DOE and ENERGY STAR rules, Food Code cleaning, computed heat of freezing); cooling towers (FEMP/EPA water balance, computed evaporation, blowdown and make-up by cycles, CDC Legionella toolkit); mechanical vs adiabatic cooling (ASHRAE evaporative cooling, computed pad outlet temperatures and water use, warehouse airflow example); cleanrooms (ISO 14644-1 table and formula, USP 797/800 air changes and pressures, clean bench vs biosafety cabinet); CRAC units and data center cooling (ASHRAE TC 9.9 ranges, LBNL 2024 energy report, Uptime 2025 PUE, computed rack airflow and PUE energy); DDC controls (GSA wireless pneumatic thermostat findings, pneumatic pressures from manufacturer literature, Guideline 36 savings from CEC and LBNL, BACnet).
- Review fixes: removed an unsourced leak-detector probe speed, an unsourced cooler setpoint range, a food-cooling tip not backed by the Food Code, and a pad effectiveness range presented as fact; removed anchors that would have mislinked insulation R-12, boiler blowdown and “clean room air” text; reworded a cooling tower sentence that auto-linked to the tower fan page.
- Images: 10 new FLUX images of work in progress (ozonesonde launch, leak detector and bubbles at a joint, compressor rack readings, blast chiller fog, ice harvesting, cooling tower fill and plume, wetted adiabatic pads, smoke test in a cleanroom, contained cold aisle with CRAC, DDC panel beside a pneumatic relay); three regenerated for odd compressors, a visible face and garbled panel text (13 images, about $0.29).
- Links: anchors for the 10 pages; 27 older pages now link to them.
- Regression: 68 tests, typecheck, lint, build; 462 sitemap pages 200 with no broken links; QA shows only the known text-extraction baseline on the new pages; every primary and supporting keyword appears on its page (one junk variant pruned).

## 2026-12-23 — Batch 46 (December 2026 keyword plan, batch 6 of 9)
- New pages (10, each 1,800+ words with diagrams, callouts, FAQs and references): BACnet (ASHRAE 135 and ISO 16484-5, objects, services and priority array, MS/TP baud rates and limits, BACnet/IP port 47808 and BBMDs, BACnet/SC from Addendum 135-2016bj, Annex L device profiles and PICS); HVAC actuators (spring return vs non-spring, control signals, Belimo, Kele and Siemens torque sizing examples, valve close-off and computed Cv); AC pressure switches (R-410A cut-out and cut-in values from Nordyne, Lennox, Goodman and Carrier manuals with CoolProp saturation temperatures, causes of trips, safe testing, differential switches); pressure transducers (outputs and supply ranges from Johnson Controls data, worked 4-20 mA and ratiometric scaling, published accuracy examples, low-pressure air selection); CAV systems (standard air equation, fan-law power chart, NBS 1982 comparison, ASHRAE 90.1 reheat limits and interpretations, CAV-to-VAV retrofit); VRF systems (Daikin limits, AHRI 1230, ASHRAE 15/34 RCL with computed minimum room areas, EPA VRF transition dates from the December 2024 rule, A2L limits); duct smoke detectors (IMC 606 and NFPA 90A thresholds and locations, exceptions, listed velocity and sampling pressure ranges, NFPA 72 testing); temperature monitoring (CDC and state data logger specifications, NIST vaccine storage, FDA cold holding, WHO and USP mapping, computed mean kinetic temperature examples); PM10 (EPA definitions and standards history, WHO 2021 guidelines, AQI breakpoints, computed Stokes settling speeds, MERV E3 efficiencies); nitrogen dioxide (NIOSH properties and limits, EPA, WHO and Health Canada limits with computed conversions, 2024 Stanford gas stove study, AQI breakpoints, EPA reduction steps).
- Review fixes: softened actuator run-time range, credited R-22 switch warning and loss-of-charge causes to Bryant’s manual only, replaced a duct-static range claim in an FAQ, reworded the EPA VRF dates to match the December 2024 rule, aligned the R-410A GWP with the site value (about 2,088), removed an unsourced claim about which pollutant drives the AQI, and reframed the USP controlled-room-temperature change as a proposal.
- Badges: varied by page type (Engineering, Educational, Troubleshooting, Installation & Maintenance).
- Images: 10 new FLUX images of work in progress (MS/TP wiring in a controller panel, damper actuator on a jackshaft, meter test of a pressure switch, transducer on a suction line, capture hood at a diffuser, brazing beside rooftop VRF units, aerosol test of a duct detector, buffered probe in a vaccine refrigerator, wind-blown dust with a particle monitor, gas burner under a range hood); four regenerated for garbled label text, a visible operator and an unrealistic capture hood (14 images, about $0.32).
- Links: anchors for the 10 pages, with “BACnet” moved from the building automation page to the new BACnet page; 30 new related links added on 27 older pages.
- Regression: 68 tests, typecheck, lint, build; 472 sitemap pages 200 with no broken links; QA shows only the known text-extraction baseline on the new pages; every primary and supporting keyword appears on its page.

## 2026-12-23 — Batch 47 (December 2026 keyword plan, batch 7 of 9)
- New pages (10, each 1,800+ words with diagrams, callouts, FAQs and references): ground-level ozone (what ozone smells like, odor threshold table, formation chemistry, EPA and WHO limits with computed conversions); offgassing (VOC sources, how long offgassing lasts, ASHRAE 62.2 ventilation formula with a 90 cfm new-home example, composite wood formaldehyde limits, low-emission certifications); musty smell in the house (mVOCs, what mold smells like, where to look, humidity targets, how to get rid of mold smell); how to reduce air pollution (WHO definition and burden figures, causes, EPA 1970–2023 and 1980–2023 emission reductions with chart, household, building and indoor actions); carbon monoxide sources in a house (CDC and CPSC statistics, source table, backdrafting and heat exchanger failures, why CO has no odour, computed density vs air, CDC symptoms and prevention); CO2 sensors (NDIR and photoacoustic principles, Beer–Lambert, published accuracy specs with computed errors at 600 and 1,000 ppm, automatic baseline calibration pitfalls, altitude error, Title 24 DCV rules, 2010 LBNL field accuracy study); carbon dioxide properties resource (formula and mass composition, CoolProp densities, phase data, R-744 saturation pressures, computed dry ice gas volumes, NOAA atmospheric levels, NIOSH and OSHA limits); radon testing (EPA action level and risk chart, test devices, closed-house protocol, follow-up rules, real estate testing); radon mitigation fans (sub-slab depressurization, EPA location rule, ANSI/AARST SGM-SF exhaust rules, fan power ranges, computed running cost, manometer checks); cyclone dust collectors (EPA efficiency ranges, Lapple cut-size and pressure-drop examples computed for several designs, pulse-jet and cartridge collectors, air-to-cloth math, NFPA 660).
- Review fixes: removed an unsourced pollution-definition attribution and used a glossary definition instead; rewrote the LBNL sensor finding to the report’s own figures (208 sensors, 47% outside ±75 ppm at 760 ppm); removed an unverified Mauna Loa 2025 value and a CAMEO claim; credited the 100-deaths-a-year generator average to CPSC’s 2017–2019 data; removed unsourced claims about heater testing, granite bedrock and sub-membrane reduction ranges.
- Section plan: the PAPR page moved to batch 48 so the new personal protection section launches with three pages (PAPR, respirator types, fume extractors); the cyclone dust collector page moved into batch 47.
- Badges: varied by page type (Educational, Troubleshooting, Engineering, Installation & Maintenance, Technical Resource).
- Images: 10 new FLUX images of work in progress (air monitoring station above smog, VOC meter beside new cabinets, moisture meter on mildewed drywall, tailpipe emissions probe, smoke pencil showing water heater backdraft, reference meter beside a classroom CO2 sensor, dry ice fog pooling on the floor, radon test kit in a basement, coupling clamp on a radon fan, cyclone inspection port at a sawmill); the radon fan image was regenerated twice for an unrealistic pipe layout and the cyclone image once for a visible worker (13 images, about $0.29).
- Links: anchors for the 10 pages; 27 new related links on older pages, including the overriding entries in exp2, exp3 and exp7.
- Regression: 68 tests, typecheck, lint, build (492 static pages); 482 sitemap pages 200 with no broken links; QA shows only the known text-extraction baseline on the new pages; every primary and supporting keyword appears on its page (junk variants “how to get rid musty smell” and “what is chemical formula of carbon dioxide” pruned).

## 2026-12-23 — Batch 48 (December 2026 keyword plan, batch 8 of 9)
- New section: Indoor Air Quality › Respirators & Fume Extraction (/indoor-air-quality/personal-protection), added to inventory.json and hubs.ts, launched with three pages.
- New pages (10, each 1,800+ words with diagrams, callouts, FAQs and references): PAPR respirators (42 CFR 84 airflow minimums of 115 and 170 L/min, HE and PAPR100 filter classes, OSHA APFs with computed maximum use concentrations, hood vs mask, pre-use checks); air purifying respirator types (OSHA definitions, nine NIOSH filter classes, cartridge colors, APF table, fit-factor rules, computed face-seal leak effect, EPA wildfire smoke advice); fume extractors (HSE rosin flux fume limits and RR900 findings, OSHA welding fume, ACGIH capture velocities, Dalla Valle airflow worked examples, makeup air load); what dust is made of (ISO and IUPAC definitions, Layton and Beamer outdoor-origin finding, Mitro meta-analysis of dust chemicals, computed Stokes settling times, EPA 2024 dust-lead clearance levels, dust mites and humidity); air quality sensors (sensor technologies, indoor monitoring parameters and reference values, EPA PM2.5 sensor targets, PurpleAir US-wide correction, 2024 AQI breakpoints, monitoring networks); electric furnaces (DOE description, kW-Btu-amp table, NEC 424 rules, HomeAdvisor and Angi costs, computed cost per million Btu with EIA prices); mobile home furnaces (HUD Code sealed-combustion rule, downflow layout, DOE 95% AFUE rule for 2028, A-coil listing, HUD duct-loss research); mobile home air conditioners (Comfort Cooling Certificate, sizing rules in 24 CFR 3285.503, 2023 SEER2 minimums, ducts and humidity); industrial portable air conditioners (MovinCool ratings, computed heat rejection and negative-pressure load, server-room example, ducting limits); AC lifespan (ASHRAE, NAHB, ServiceTitan and Carrier data, R-22 status, PNNL repair guidance, computed SEER energy comparison).
- Plan change: the air quality monitor topic was published as /indoor-air-quality/pollutants/air-quality-sensors to avoid competing with the existing indoor air quality testing and monitors page; plan90.json updated.
- Review fixes: replaced an unsupported winter-dust FAQ, softened the PAPR100 final-rule status to what AIHA reported, reworded two sentences whose existing anchors produced misleading links, and labeled the climate run-hour figures as illustrative.
- Images: 10 new FLUX images of work in progress (PAPR airflow check, respirator cartridge fitting, solder fume captured by an extraction arm, dust in a sunbeam during damp dusting, sensor collocation on a monitoring rooftop, clamp meter on an electric heater assembly, filter change in a manufactured home furnace closet, gauges on a mobile home condenser, spot cooler ducted to a drop ceiling, corroded condenser being replaced); the electric furnace image was regenerated once because the clamp meter was not around a conductor (11 images, about $0.25).
- Links: anchors for the 10 pages; “fume extractor” moved from the industrial air purifier page and “spot cooler(s)” from the AC rental page to the new dedicated pages; 29 related links added on older pages, including overriding entries in exp2, exp3, exp4 and exp6. Removed an unused date constant in exp4.ts left after the related-link edits.
- Regression: 68 tests, typecheck, lint, build (503 static pages); 493 sitemap pages 200 with no broken links; QA shows only the known text-extraction baseline on the new pages; every primary and supporting keyword appears on its page (junk variants “what is dust made of - ai”, “air quality sensing mi”, “commercial air portable air conditioner” and “how long do ac last” pruned).

## 2026-12-23 — Batch 49 (December 2026 keyword plan, batch 9 of 9)
- New pages (8 articles, each 1,800+ words with diagrams, callouts, FAQs and references): HVAC duct repair (ENERGY STAR and HUD leakage figures, UL 181/181A/181B closures, LBNL duct-tape findings, computed sensible loss from supply leaks, 2021 IECC R403.3 leakage limits, Angi/Fixr/HomeGuide 2026 repair costs); insulated flex duct (DOE Building America construction, 2021 IECC R-8/R-6/R-4.2 rules, computed area and airflow table by size, ADC support and sag limits, LBNL and Texas A&M compression research, connection steps, cost ranges); new HVAC system financing (computed amortization table and interest bars, CFPB on deferred interest vs 0% APR with a worked example, option comparison, CFPB PACE rule effective March 1, 2026, IRS 25C end for property placed in service after 2025, DOE HEEHR rebates up to $8,000); commercial HVAC preventive maintenance (FEMP four maintenance approaches, 12–18% PM savings and >55% reactive share, ANSI/ASHRAE/ACCA Standard 180 scope and plan elements, cooling and heating task tables, example schedule, KPIs, cost model); HVAC maintenance plans (ANSI/ACCA 4 QM-2019 R2024, plan tasks, Angi/Fixr/This Old House 2026 costs, break-even example, comparison checklist); 2 stage air conditioners (Copeland two-step scroll 65–67%/100%, computed low-stage capacities and run fractions, Y1/Y2 wiring, DOE 2023 regional SEER2/EER2 minimums, commissioning checks); air conditioner and heater combos (unit types, computed heat per kW and heat-strip amps at 230/208 V, DOE PTAC sleeve definition and EER formula, retailer cost ranges); energy-efficient building design (EIA 2023 building energy shares, DOE passive solar five elements, 2021 IECC envelope, air-leakage and duct values, computed ceiling and infiltration example, verification steps).
- New calculators (2): cubic feet calculator (box or cylinder, five length units, ft³/yd³/in³/m³/gal/L and CFM for one air change) and EER calculator (EER, COP, kW/ton, full-load kWh and cost), with formulas in formulas2.ts, 5 new unit tests and long-form guides in the new tg6.ts (both pass the 1,800-word and diagram test).
- Images: 10 FLUX images of work in progress (mastic over mesh on a duct joint, flex duct on saddle straps, heat pump line-set connection, rooftop unit belt check, condenser coil rinse, two-step scroll compressor wiring, PTHP chassis into a wall sleeve, blower door test on a new house, measuring a box, clamp meter on a running condenser); four were regenerated for visible faces, a wrong compressor type and smoke, and the clipboard text in the financing image was blurred (14 images, about $0.32).
- Links: anchors for the 10 pages (“energy efficiency ratio” left on the efficiency ratings page because of a clash); 26 related links added on older pages, including overriding entries in exp1, exp5, exp8 and exp9. Removed an unused date constant in exp1.ts left after the related-link edits.
- Regression: 75 tests, typecheck, lint, build (513 static pages); 503 sitemap pages 200 with no broken links; QA shows only the known text-extraction baseline; every primary and supporting keyword appears on its page.
- The 90-page December keyword plan is now complete. Next: heading and section upgrades on existing pages. Still not done: domain cutover, DNS changes, ALLOW_INDEXING and email setup (not authorized).

## 2026-12-23 — Heading and section upgrades on existing pages (December keyword plan, no new URLs)
- Re-checked the 875 keywords that the December plan assigned to existing pages against the built site: 54 were already covered. About 390 were brand, store, local, news, automotive, pneumatic-tool, medical-treatment or misspelled queries and were set aside, not forced into pages.
- Five upgrade passes edited about 75 existing pages, with 21 heading renames, about 25 new sections and about 150 new FAQs. Examples:
  - bathroom fan-light combos, quiet ENERGY STAR sone limits, wall-mounted fans and grille covers;
  - bath fan motor replacement steps; floor and ceiling vents; cold air return vents; fresh air intake types; water dripping from AC vents; range hood installation steps;
  - square feet per ton by AC size; room size by BTU, from the ENERGY STAR chart; what BTU means on an AC; AC replacement cost by size (PickHVAC 2026);
  - SEER to SEER2 chart with computed yearly kWh; 2–5 zone mini-splits; the outside AC unit's names; package units and RTUs; chiller sizes with computed flow;
  - HVAC technician pay and training (BLS May 2024); HVAC full form; CO2 danger levels (OSHA, NIOSH); particulate matter definition (EPA); VOC examples; recirculation pumps.
- New figures come from ENERGY STAR, BLS, DOE, EPA, OSHA and NIOSH, or from the cost guides already cited on each page; all others were calculated on the page.
- Fixed the section-insertion helper so it edits the article file that actually renders when a URL is defined in more than one file (new > exp > wave > core).
- Exact-phrase coverage of the assigned keywords rose from 54 to about 270. Most remaining phrases are close wording variants of intents that are now covered.
- Regression: 75 tests, typecheck, lint and build (513 static pages) pass. The audit finds 503 pages returning 200 and no broken links. QA shows only the known text-extraction baseline.

## 2026-12-23 — Batch 50 (keyword mapping of workbook 1: first new pages and upgrade)
- Keyword mapping of the 1,366-keyword workbook is in the Sheet "ClimateFlowSystems keyword mapping" (Summary, Keyword map, Page upgrades, New pages, Competitor gaps, Method). This batch builds the three largest new-page clusters and the largest page upgrade.
- New pages (each 2,195–2,941 words by the site counter, with process and bar diagrams, tables, callouts, FAQs and named references): HVAC ductwork pillar (DOE duct guidance, IRC M1601.4.1 and M1602.2, 2021 IECC R403.3 leakage and duct insulation, Manual D velocity limits via Energy Vanguard and BASC, computed round-duct capacities at 0.08 in./100 ft, equivalent diameters); wall-mounted fans (published Air King and Dayton specs with computed cfm/W and running cost at 18.2 ¢/kWh, OSHA 1910.212(a)(5) guard rule, DOE coverage guidance, UL 507, CDC heat warning); industrial dust collectors (EPA fact sheets for pulse-jet and cartridge fabric filters, cyclones, venturi scrubbers and ESPs, EPA pressure classes, OSHA Technical Manual capture velocity, OSHA eTool and Donaldson transport velocities, computed downdraft face velocity, CSB study, NFPA 660, OSHA Table Z-1 and silica PEL, EPA 2002 cost ranges).
- Upgrade: the bathroom exhaust fan page's installation section is now a full replacement guide (three routes with Broan-NuTone, Panasonic and Home Depot time estimates, before-you-buy list, tools, 8 steps, motor-only swap, when to call an electrician, neutral makers note) with three new FAQs; five long-missing supporting keywords now appear on the page.
- Images: 3 FLUX 3.1 images (duct trunk under basement joists, wall fan on a garage wall, outdoor pulse-jet cartridge collector); the duct image was regenerated once (ball-valve-style damper handles and ducts resting on shelving) and the collector image once (a visible face). 5 images, about $0.11.
- Links: anchors for the 3 pages; "baghouse" and "pulse-jet" moved from the cyclone dust collector page to the new industrial page; 15 related links added on older pages.
- Regression: 75 tests, typecheck, lint, build; 506 sitemap pages 200 with no broken links; every primary and supporting keyword of the new pages and the bathroom page appears on its page.

## 2026-12-23 — Batch 51 (keyword mapping of workbook 1: remaining new pages and three upgrades)
- New pages (2,364–4,010 words by the built-page counter, each with process and bar diagrams, tables, callouts, FAQs and named references): industrial ventilation and LEV (OSHA Technical Manual Section III Ch. 3 parts, capture velocity, entry loss, stack and testing rules; ACGIH capture velocity ranges and Dalla Valle hood equations via university course notes; computed hood airflow at each distance and acetone dilution example; HSE 14-month COSHH test interval); what HVAC technicians do (BLS Occupational Outlook Handbook, May 2025 pay and 2025–2035 projections; EPA Section 608 types and rules; Section 609); occupational exposure limits (OSHA annotated PELs and 1910.1000(d)/(e) TWA and mixture rules; NIOSH Pocket Guide values for CO, CO2, ammonia, formaldehyde, ozone, acetone, R-22 and manganese fume; ppm conversion checked against NIOSH factors); Ohm’s law wheel in the Engineering Library (12 formulas, computed heat strip output at 240/230/220/208 V, NEC Chapter 9 Table 8 wire resistance, NEC continuous-load rule); unit heaters (10 CFR 431.242/431.246 DOE design standard, NRCan 80% minimum, maker efficiency ranges, IFGC garage ignition-source and public-garage height rules, computed heat loss and gas vs electric cost per MMBtu).
- Upgrades: evaporative cooler page gets a computed supply-temperature table and chart (85% effectiveness, ASHRAE psychrometrics) and a portable air cooler / evaporative cooling fan section with DOE air-change and relief-opening guidance and a neutral makers note naming Portacool; registers page now targets air vents and AC vents in its title, first heading, text and two new FAQs; refrigeration cycle page gets a plain how-a-fridge-works explanation and a cited invention history (ASME landmark, ASHRAE chronology, DOE) with three FAQs. What Is HVAC technician section updated to BLS May 2025 data and links to the new page.
- Images: 5 FLUX 3.1 images; the technician image was regenerated once (face visible), the heat strip image once (garbled meter dial text) and the unit heater image once (gas pipe not connected). 8 images, about $0.18.
- Links: anchors for the 5 pages; "local exhaust ventilation" moved from the fume extractor page to the new industrial ventilation page; 23 related links added on older pages.
- Regression: 75 tests, typecheck, lint, build; 511 sitemap pages 200 with no broken links; every primary and supporting keyword of the new pages and the new upgrade keywords appear on their pages.

## 2026-12-23 — Batch 52 (keyword mapping: ten page upgrades)
- VOCs: title, SEO title and first heading now say "volatile organic compounds"; new subsection on choosing an air purifier for VOCs (CADR covers particles only, sorbent amount, permanganate media for formaldehyde, link to activated carbon filters).
- PM2.5: new PM1 vs PM2.5 vs PM10 comparison table (EPA definitions, 2024 NAAQS) and a measurement section comparing the 40 CFR 50 Appendix L gravimetric reference method, continuous monitors and low-cost optical sensors.
- AQI: PurpleAir named, EPA US-wide correction equation (Barkjohn et al. 2021, extended 2022) with its error figures; FAQs on hazy days and PurpleAir map accuracy.
- Fans: metal fans section with metal vs plastic table and OSHA guard rule (high velocity fans); blower vs fan section with ASME pressure-ratio classes and computed in. w.c. (axial vs centrifugal); industrial floor, wall and ceiling fan guidance and two FAQs (industrial fans).
- Dust collection: dust bags, filter bags and canister filters section with published Rockler, Grizzly and Powermatic ratings and NIOSH wood dust REL.
- R-134a: automotive refrigerants and what drives the cost to recharge car AC, with no invented prices.
- Calculators: BTU per square foot table computed from the ENERGY STAR chart and a "how many BTUs do I need" FAQ pointing to Manual J; volume formulas (cube, box, cylinder, sphere, cone, prism) with worked examples and cubic feet to cubic meters on the cubic feet calculator.
- Regression: 75 tests, typecheck, lint, build; 511 sitemap pages 200, no broken links; every new upgrade keyword appears on its page.

## 2026-12-23 — Batch 53 (keyword mapping: ten more page upgrades)
- Do air purifiers work: new "air purifier benefits" section with EPA Guide to Air Cleaners evidence statements and an evidence-strength table.
- Air handler: commercial AHU section renamed and expanded (AHU sections process diagram, AHU vs RTU, where AHUs sit, DOAS).
- Carbon dioxide properties: at-a-glance table at the top (symbol and formula, meaning of the name, linear O=C=O structure, molar mass, CAS 124-38-9, other names).
- Air purifier buying guide: air purification filter families paragraph and FAQs on high efficiency purifiers and water air purifiers.
- Personal air purifier: small room air purifier section with EPA minimum CADR chart (about two-thirds of floor area).
- Tank volume: gallon calculator section with exact conversions and computed examples.
- Exhaust fans: ceiling exhaust fans, extractor fans (UK term) and portable exhaust fans with backdraft dampers.
- Media filter cabinet: now targets whole house air filters in title and SEO title, with a whole-house filter types table before the installation steps.
- AC replacement cost: FAQs on what an aircon costs and what to check before buying; cleanroom: FAQs on cleanliness classes and the clean rooms spelling.
- Regression: 75 tests, typecheck, lint, build; 511 sitemap pages 200, no broken links; every new upgrade keyword appears on its page.

## 2026-12-23 — Batch 54 (keyword mapping: ten more page upgrades)
- Vent covers: filters for air vents (why supply-vent filters restrict a branch; filter on the return instead) and furnace vent covers (register covers and maker-approved guards for high-efficiency vent terminations).
- Smog: word origin from EPA’s London history (coined 1905, credited to Des Voeux, earlier printed uses), S.M.O.G spelling and the separate SMOG readability formula.
- Residential heating and cooling: furnace air conditioner systems (A/C furnace unit pair, matched coil and blower, dual fuel).
- Attic ventilation: attic fan replacement and attic fan motor guidance, with the case for removing and sealing instead.
- AC brands: FAQs on the best brands and the best heating and air conditioning unit (no single best; sizing, matching, warranty, installer).
- Laws of thermodynamics: FAQ on the "thermal dynamics" misspelling and the word origin.
- Carbon monoxide sources: signs of CO in buildings and vehicles, CDC car, garage and generator advice, what to do (call 911), no medical advice.
- Indoor air quality testing: seven-step routine for checking air quality at home (CO alarms, radon at 4 pCi/L, CO2, PM2.5, EPA humidity range, moisture, exhaust fans) and a no-monitor FAQ.
- Space heaters: heater fans (fan-forced heaters) and why 1,500 W is about 5,100 Btu/h whatever the type; inline duct fans: heat register booster fans.
- Regression: 75 tests, typecheck, lint, build; 511 sitemap pages 200, no broken links; every new upgrade keyword appears on its page.

## 2026-12-23 — Batch 55 (keyword mapping: ten more page upgrades)
- Personal fans: office fan wording; whole-house ventilation: "Does air con provide ventilation?" (recirculation vs outdoor air, ASHRAE 62.2).
- Ozone generators: FAQ on ozone air purifiers with EPA position; AC and heater combo: FAQ on units that do AC heating and cooling (heat pump vs heat strip).
- DOAS: D.O.A.S. spelling; whole-house air purifier: what an HVAC air purifier covers.
- What is indoor air quality: IAQ definition and a table of the three families of indoor air contaminants.
- Types of HVAC systems: "Types of air conditioners at a glance" table (nine types).
- Fume extractor: metal fume fever (zinc oxide fume, timing from CDC-archived clinical literature, NIOSH and OSHA limits, prevention, no medical advice).
- Offgassing: outgassing in engineering and space (NASA ASTM E595 screening, TML below 1.0%, CVCM below 0.10%).
- Regression: 75 tests, typecheck, lint, build; 511 sitemap pages 200, no broken links; every new upgrade keyword appears on its page.

## 2026-12-23 — Batch 56 (keyword mapping: ten more page upgrades)
- What is HVAC: one-sentence "What’s HVAC" answer; window fan: bathroom window exhaust fans (IRC R303.3 window or fan option, 50 cfm, shutter, sealing).
- Musty smell: British "mouldy smelling" wording; Manual J: web tools such as CoolCalc, ACCA approved-software check, calculating heating load by hand vs full Manual J.
- Blower motor: heater blower wording (and the separate car heater blower); ozone layer: what a chlorofluorocarbon is vs HCFC and HFC.
- Air ionizers: "ionizators" FAQ; chiller: HVAC chiller wording; energy efficient ACs: FAQ on what counts as a high efficiency HVAC system (ENERGY STAR floor).
- Warehouse cooling: section renamed for OSHA heat regulations, with the mid-2026 status (supplemental proposal expected; check OSHA for current status) and new references.
- Regression: 75 tests, typecheck, lint, build; 511 sitemap pages 200, no broken links; every new upgrade keyword appears on its page.

## 2026-12-23 — Batch 57 (keyword mapping: ten more page upgrades)
- Duct size calculator: "HVAC duct calculator" wording; refrigerants: who may buy R-12 under EPA rules (Section 609 small containers, Section 608, illegal online small cans).
- Oscillating fan with remote; ideal gas law and gaseous properties; air movers sold as floor fan ventilators; mold page: what indoor air quality testing for mold can and cannot show.
- Industrial air purifier: industrial air filtration framing; PM10: "particulate matter 10".
- Fan laws: new section on fan curves, fan characteristics by wheel type, a five-step fan selection procedure and variable speed fans.
- HFC refrigerants: global warming potential of refrigerants and the direct vs indirect refrigerant environmental impact.
- Regression: 75 tests, typecheck, lint, build; 511 sitemap pages 200, no broken links; every new upgrade keyword appears on its page.

## 2026-12-24 — Batch 58 (keyword mapping: last eight page upgrades)
- Types of air pollutants: new section on air pollution chemistry (NO2 photolysis and ozone, titration, sulfate, nitrate, secondary organic aerosol, PAN, indoor ozone-terpene reactions per EPA), with table, process diagram and callout.
- HVAC glossary: new section on HVAC engineering standards (ACCA, ASHRAE, SMACNA, NFPA, AHRI) and HVAC design specifications (CSI MasterFormat Division 23), plus two FAQs.
- Manual S: "HVAC equipment selection"; radon: "radon in indoor air" plus EPA average indoor and outdoor levels FAQ; indoor CO2: "carbon dioxide in indoor air"; dust: short-answer FAQ for the AI-style "what is dust made of" query.
- Hubs: Air Distribution hub retitled "Air Distribution Systems: Grilles, Diffusers, Returns, Zoning" with an intro defining air distribution systems; Duct Design hub intro opens with the core duct design principles.
- "what is dust made of - ai" is the same intent as the page's primary keyword and is not added as a separate registry phrase.
- With this batch every "upgrade existing page" row in the keyword map has been worked.
- Regression: 75 tests, typecheck, lint, build; 511 sitemap pages 200, no broken links; every new keyword appears on its page; new tables checked at 390 px.

## 2026-12-24 — Cannibalization fix (the two High rows in the keyword map)
- "will an air purifier help with smell" now belongs only to /indoor-air-quality/air-purifiers/air-purifier-for-odors (primary). Removed from the supporting list of do-air-purifiers-work; that page now hands the smell question over in one paragraph with a contextual link and a related link. Merged the two near-identical "help with smell(s)" FAQs on the odors page into one.
- "erv installation" now belongs only to /ventilation/erv-hrv/erv-installation (primary). Removed from the supporting list of energy-recovery-ventilator; that page's SEO title is now "Energy Recovery Ventilator (ERV): How It Works, Sizing, Costs", its H1 says "Ducting Options, Costs and Maintenance", the "Installation configurations" H2 is now "Ducting configurations" (anchor id unchanged) and it links to the installation guide.
- Note: a registry scan still finds 23 other keywords listed on two pages (13 of them are one page's primary keyword), mostly brand serial-lookup pages vs the general lookup page and portable AC variants. Not changed; left for the owner to decide.
- Regression: 75 tests, typecheck, lint, build; 511 sitemap pages 200, no broken links.

## 2026-12-24 — Keyword registry de-duplication (23 keywords, each now on one page)
- Rule used: the page whose primary keyword or exact topic matches keeps the keyword; it is removed from the other page's supporting list. No keyword was deleted from the registry.
- ac control panel → Parts of an Air Conditioner; air purifier for burnt smell → Air Purifier for Odors (new FAQ); bathroom dehumidifier → Bathroom Dehumidifier; Carrier, Goodman, Lennox and York serial lookups → their brand pages; furnace dripping water and furnace leaking water → Furnace Leaking Water (new FAQ); the three heat pump vs tankless variants → Heat Pump vs Tankless Water Heater (new sentence and FAQ); high efficiency gas furnace → High-Efficiency Furnace (Furnace Types primary is now "gas furnace"); how to save money on utilities and how to save on electric bill → Lower Heating and Cooling Bills (two FAQs; SEER calculator primary is now "seer savings calculator"); the three "without hose" variants → Portable AC Without Hose (new paragraph); photoelectric smoke alarms and what is an ionization smoke alarm → Ionization vs Photoelectric (new FAQ); pump for heating → Hydronic Heating (new FAQ); the two wall-mounted no-outdoor-unit variants → AC Without Outdoor Unit (new FAQ).
- Related links added where the losing page did not link the winner (wiring diagram → parts of an AC; residential heating and cooling → hydronic heating; lower bills → SEER calculator).
- Registry volume figures were left unchanged (they come from the original keyword files).
- Regression: 75 tests, typecheck, lint, build; registry has no keyword on two pages; every moved keyword appears on its page; 511 sitemap pages 200, no broken links.

## 2026-12-24 — Batch 59 (10 new troubleshooting and component pages, competitor-gap topics)
- New pages: furnace flame sensor, furnace igniter, furnace limit switch, furnace short cycling (heating problems); heat pump defrost cycle (heat pumps); condensate pump (pumps and piping); AC contactor and thermostat not working (controls); AC making noise and AC breaker keeps tripping (AC problems).
- Topic source: competitor-gap review. The owner's keyword files are fully used; these topics have dedicated pages at manufacturers and major HVAC sites but none on this site. Search volume and KD were not measured (registry volume 0, kd null, source "gap"); no figures were estimated.
- Each page: 1,800+ words (1,828–2,227), process diagram, tables, key-point and safety callouts, 6–8 FAQs, references, engineering photo (FLUX, 10 images).
- Notable content: flame rectification and microamp ranges (Ferguson, Trane, ACHR); igniter materials and resistance (White-Rodgers, ACHR); limit testing method (ICP manual) and temperature-rise airflow formula; Honeywell cycle-rate table; defrost control logic (Amana, Trane, Carrier via HVACR School); IMC 307 condensate pump interlock (ICC); NEC Article 440 nameplate sizing, NEC 240.4(G) and the 210.8(F) outdoor GFCI status as of December 2026 (TIA 1924 rejected, appeal pending; WA and CO exemptions).
- Inbound links: related links added on 13 existing pages; new anchor phrases; "flame sensor" anchor moved from Furnace Not Working to the new flame sensor page.
- Regression: 75 tests, typecheck, lint, build; 521 sitemap pages 200, no broken links; registry has no keyword on two pages; every new keyword appears on its page; no horizontal page overflow at 390 px.

## 2026-12-24 — Batch 60 (10 new troubleshooting and component pages, competitor-gap topics)
- New pages: furnace pressure switch, furnace making noise, furnace blower won’t turn off, furnace blinking light codes (heating problems); furnace gas valve and hard start kit (controls); AC smells, AC refrigerant leak, mini split not cooling, AC leaking water (AC problems).
- Topic source: competitor-gap review (manufacturer and major HVAC sites cover each; this site did not). Search volume and KD not measured (registry volume 0, kd null, source "gap").
- Each page 1,800+ words with process diagram, tables, key-point and safety callouts, FAQs, references and an engineering photo (10 FLUX images).
- Notable content: pressure switch set points and manometer method (Ferguson, Carrier, Bryant); inlet and manifold gas pressures from Rheem, Trane, York, Amana, Bryant manuals; delayed ignition and oil puffback; fan limit controls and blower energy cost arithmetic; Carrier code 33 to 13 lockout logic and Goodman 1-hour ignition lockout; three-wire potential relay vs PTC hard start kits; dirty sock syndrome (ACHR); formicary corrosion (Carrier, ACHR); mini-split mode conflicts and protection modes; secondary drain pan code logic.
- Also corrected the condensate pump page’s water-volume sentence to a computed figure (about 8.5 lb, roughly one gallon, per hour for a 3-ton system at 9,000 Btu/h latent load).
- Inbound related links added on 15 existing pages; new anchor phrases (the existing "start capacitor" anchor stays with the capacitor page).
- Regression: 75 tests, typecheck, lint, build; registry has no keyword on two pages; every new keyword appears on its page.

## 2026-12-24 — Batch 61 (10 new troubleshooting, controls and airflow pages, competitor-gap topics)
- New pages: AC float switch, thermostat C wire, AC disconnect (controls); furnace control board, furnace burning smell, furnace pilot light (heating problems); AC won’t turn off, AC not turning on (AC problems); heat pump making noise (heat pumps); HVAC dampers (air distribution).
- Topic source: competitor-gap review (manufacturer, code and major HVAC sites cover each; this site did not have a dedicated page). Search volume and KD not measured (registry volume 0, kd null, source "gap").
- Each page 1,800+ words with a process or bar diagram, tables, key-point and safety callouts, FAQs, references and an engineering photo (10 FLUX images).
- Notable content: IMC 307.2.3 / IRC M1411.3.1 overflow-protection methods and a computed pan fill-time table; Bryant and White-Rodgers board timings and the 40 VA ÷ 24 V fuse arithmetic; Google Nest C-wire and Power Connector requirements with 18 AWG voltage-drop math; AHRI 270 sound power vs pressure with a computed distance chart; furnace temperature-rise vs airflow table; Manual S runtime illustration and daily running cost at 18.2 ¢/kWh; thermocouple millivolt tests and HUD pilot gas use (72 therms/yr); AMCA 511 leakage classes, WA/IECC damper limits, UL 555/555S and NFPA 80/105 test intervals; NEC 440.14 within-sight rule and MCA/MOCP/115% disconnect sizing example.
- Anchors: "float switch" moved from the clogged drain page and "C wire"/"common wire" moved from the thermostat wiring page to the new dedicated pages.
- Inbound related links added on 24 existing pages.
- Regression: 75 tests, typecheck, lint, build; 541 pages crawled, 0 non-200, 0 broken links; registry has no keyword on two pages; every new keyword appears on its page; mobile width 390 on all new pages.

## 2026-12-24 — Batch 62 (10 new controls, maintenance, venting and airflow pages, competitor-gap topics)
- New pages: HVAC transformer, thermostat fan On vs Auto, heat pump thermostat wiring, thermostat placement (controls); AC compressor not turning on (AC problems); mini split cleaning, blower wheel cleaning (maintenance); furnace vent pipe (furnaces); heat strips (heat pumps); HVAC plenum (duct design).
- Topic source: competitor-gap review; search volume and KD not measured (registry volume 0, kd null, source "gap").
- Each page 1,800+ words with a process or bar diagram, tables, callouts, FAQs, references and an engineering photo (10 FLUX images).
- Notable content: transformer VA = I × 24 V with sealed/inrush sizing (Schneider, Elliott) and a load audit; FSEC re-evaporation data and Energy Vanguard humidity test for fan On, with blower cost and filtration-pass math; Copeland, Goodman/Daikin and Manitowoc compressor tests (overload 3–4 h reset, C–S + C–R = S–R) and start-voltage drop math; Mitsubishi/Bryant/Trane mini-split filter intervals and condensate rate; IFGC 503.4.1/503.8/503.10.8 venting rules and clearance table; heat kit kW/amps/MCA, 208 V derating (×0.75) and running cost vs COP; IRC M1601.1.1 cavity plenum rules, PNNL leakage warning and velocity/velocity-pressure tables; fan-law ECM power penalty for dirty wheels; Honeywell/Emerson/Carrier/LUX/GE O vs B guidance; Bryant/Aprilaire/Honeywell/Lennox placement rules, ADA reach and load-offset math.
- Anchors: "heat strips" moved from the aux heat page to the new heat strips page.
- Inbound related links added on 21 existing pages.
- Regression: 75 tests, typecheck, lint, build; 551 pages crawled, 0 non-200, 0 broken links; no keyword on two pages; every new keyword appears on its page; mobile width 390 on all new pages.

## 2026-12-29 — Batch 64 (10 new refrigerant service, controls, combustion-safety, oil heat and zoning pages, competitor-gap topics)
- New pages: AC evacuation, nitrogen pressure test, suction line accumulator (coils and refrigerant); line voltage thermostat, oil burner cad cell (controls); combustion air, chimney liner, heating oil tank (furnaces); backdraft test (gas safety); bypass damper (air distribution).
- Topic source: competitor-gap review; search volume and KD not measured (registry volume 0, kd null, source "gap"). Overlap checked against existing pages and keywords before writing.
- Each page 1,834–1,963 words with a process or bar diagram, tables, callouts, formulas with legends, FAQs, references (at least one code, government or standards source) and an engineering photo (10 FLUX images).
- Notable content: 500-micron target and vapor-pressure table, decay test and breaking vacuum with refrigerant; nitrogen test pressures from published manuals, P2 = P1 × T2/T1 correction and nitrogen cylinder safety; accumulator U-tube and oil return hole, placement on heat pumps and field floodback checks; NEC 424.19/424.20 disconnect rules and 125% load sizing for line voltage thermostats; Beckett cad cell resistance limits, F-F test and the danger of repeated resets; IFGC 304 combustion air methods with worked sizing, louver free area and the known infiltration rate formula; Connecticut CAZ pascal limits, spillage times from CT, Vermont and DOE, and failure rates from a DOE program; orphaned water heaters, liner types and IFGC connector rules; 40 CFR 280 heating oil exclusion, Connecticut DEEP checklist and state thresholds; bypass sizing (system cfm minus smallest zone), return-mixing math and alternatives to bypass.
- Anchors: new anchors for all 10 pages; humidifier "bypass damper/duct" and waste-oil "oil tank" contexts deliberately left unlinked.
- Inbound related links added on 30 existing pages.
- Regression: 84 tests (including the page standards gate), typecheck, lint, build; 571 pages crawled, 0 non-200, 0 broken links; no keyword on two pages; every new keyword appears on its page; mobile width 390 on all new pages.

## 2026-12-29 — Batch 63 (10 new controls, refrigerant, hydronic and furnace-safety pages, competitor-gap topics)
- New pages: thermostat wire, furnace blower capacitor, boiler aquastat, boiler low water cutoff (controls); filter drier, crankcase heater, A2L refrigerants (coils and refrigerant); boiler expansion tank (pumps and piping); how to bleed radiators (boilers and radiant); furnace door switch (heating problems).
- Topic source: competitor-gap review; search volume and KD not measured (registry volume 0, kd null, source "gap"). A planned duct sealing page was dropped because it overlapped the existing duct repair page; its aerosol (Aeroseal) sealing section was added to the duct repair page instead.
- Each page 1,800+ words with a process or bar diagram, tables, callouts, FAQs, references (at least one code, government or standards source) and an engineering photo (10 FLUX images).
- Notable content: thermostat wire voltage-drop formula from 6.32 ohm/1,000 ft and NEC 725 / IRC Chapter 43 cable substitutions; filter drier flash-point explanation, restriction vs low-charge table, EPA 608 recovery; crankcase heater migration chain, Copeland 12 h / Trane 24 h pre-start rules, DOE 10 CFR 430.32 off-mode limits and R = V²/P test math; A2L classes (ASHRAE 34), LFL table, UL 60335-2-40 RDS at 25% LFL, cylinder rules and the May 2026 EPA rule; capacitor µF = 2,652 × I ÷ V under-load test; IRC Table M2003.2 and the UMC/CMC expansion tank equation; bleed order, pressure head math and DOE seasonal guidance; triple aquastat LO/DIFF logic, IRC M2002 and ASME Section IV controls; LWCO float vs probe, IRC M2002.5, CSD-1 and published service intervals; door switch safety and CPSC CO guidance.
- Corrected an outdated sentence on the AC freon page (the January 1, 2026 R-410A installation deadline was removed by EPA in May 2026).
- Anchors: "A2L refrigerant(s)" moved from the refrigerants page to the new A2L page; "aerosol duct sealing" and "Aeroseal" added to the duct repair page; new anchors for all 10 pages.
- Inbound related links added on 26 existing pages.
- Regression: 84 tests (including the page standards gate), typecheck, lint, build; 561 pages crawled, 0 non-200, 0 broken links; no keyword on two pages; every new keyword appears on its page; mobile width 390 on all new pages.
