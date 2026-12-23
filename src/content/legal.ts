/**
 * Trust and compliance pages. Owner-supplied facts (Dec 2026): the site is run by the ClimateFlowSystems
 * engineering team, contact email contact@climateflowsystems.com, no public location or street address.
 */
const EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@climateflowsystems.com';
const UPDATED = 'December 23, 2026';

// Analytics wording appears only when the matching ID is configured, so the policy always matches what runs.
const USES_GA = Boolean(process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_GTM_ID);
const USES_CLARITY = Boolean(process.env.NEXT_PUBLIC_CLARITY_ID);
const ANALYTICS_TEXT: string[] = [
  ...(USES_GA ? ['Analytics: we use Google Analytics 4 to see which pages are read and how people reach them: pages viewed, the referring site, approximate location derived from the IP address, device and browser. It sets first-party cookies. You can opt out with Google\u2019s browser add-on at tools.google.com/dlpage/gaoptout.'] : []),
  ...(USES_CLARITY ? ['Usage recordings: we use Microsoft Clarity to see how pages are used, such as clicks, scrolling and how the layout looked, so we can fix confusing pages. Clarity sets cookies; Microsoft\u2019s privacy statement is at privacy.microsoft.com.'] : []),
  ...(USES_GA || USES_CLARITY ? ['Visitors in the European Economic Area, the United Kingdom and Switzerland get no analytics cookies: Google tags run with storage denied for them, and Clarity does not load in browsers set to a European time zone.'] : []),
];

/** Date each page's text last changed (YYYY-MM-DD), used for the sitemap's lastmod. Update it with the text. */
export const LEGAL_MODIFIED: Record<string, string> = {
  about: '2026-12-22', contact: '2026-12-23', 'privacy-policy': '2026-12-23', terms: '2026-12-23',
  disclaimer: '2026-12-23', 'advertising-disclosure': '2026-12-23', 'editorial-policy': '2026-12-23',
};

export type LegalPage = { title: string; description: string; intro?: string; sections: { h: string; p: string[] }[] };

export const LEGAL: Record<string, LegalPage> = {
  about: {
    title: 'About ClimateFlowSystems',
    description: 'Who we are, what ClimateFlowSystems publishes, and how we research HVAC, airflow, ventilation and moisture-control engineering content.',
    sections: [
      { h: 'Who we are', p: ['ClimateFlowSystems is run by a team of engineering specialists in heating and cooling, airflow and duct design, ventilation, indoor air quality and moisture control. The team brings practical industry experience to every topic and researches standards, manufacturer documentation and published studies from around the world, so each guide explains how equipment behaves in real buildings as well as on paper.'] },
      { h: 'What we publish', p: ['ClimateFlowSystems is an independent engineering knowledge site covering heating and cooling, airflow and ducts, ventilation, indoor air quality and moisture control. We publish educational guides, engineering explanations, troubleshooting guides and free calculators for homeowners, students, technicians and engineers.'] },
      { h: 'How we work', p: ['Every technical page is written from primary references — ASHRAE, ACCA, AHRI, HVI, ENERGY STAR, the US Department of Energy, the EPA, building codes and manufacturer documentation — and cites them. Calculators are unit-tested against worked reference values. See our Editorial Policy for details.'] },
      { h: 'What we do not do', p: ['We do not claim to have tested products we have not tested, and we do not publish invented data. Our content is educational and is not a substitute for a licensed professional assessing your building.'] },
      { h: 'Who runs the site', p: ['ClimateFlowSystems.com is operated by the ClimateFlowSystems engineering team. We do not publish an office address; email is the way to reach us: ' + EMAIL + '.'] },
    ],
  },
  contact: {
    title: 'Contact',
    description: 'Contact the ClimateFlowSystems editorial team with questions, corrections, calculator problems, topic suggestions or advertising inquiries.',
    intro: 'The quickest way to reach the editorial team is the form below. Messages are private and go straight to the people who write and check our guides.',
    sections: [
      { h: 'What to include', p: ['For a question about a guide or calculator, include the page address and the numbers you entered or the sentence you are asking about. We answer from the same sources the page cites, so the more specific the question, the better the answer.', 'For a correction, tell us the statement, why you think it is wrong and, if you can, the standard, code section or manufacturer document that shows the right value. Verified corrections are made promptly and the page date is updated.'] },
      { h: 'What we can and cannot help with', p: ['We can explain how equipment works, what a standard or code requirement means, how a calculation is done and what to ask a contractor. We cannot diagnose a specific system remotely, approve an installation, recommend a local contractor or give a price for your home. For anything involving gas, refrigerant, electrical work or a possible carbon monoxide problem, contact a licensed professional or your utility; for an emergency, leave the building and call your local emergency number.'] },
      { h: 'Comments on guides', p: ['Every page has a comment and feedback box at the bottom. Public comments are reviewed before they appear; private messages sent from those boxes reach the same team as this form.'] },
      { h: 'Email', p: ['You can also write to ' + EMAIL + '. We read every message; corrections to technical content are prioritized.'] },
      { h: 'Privacy requests', p: ['To ask what information we hold about you, or to have a comment or message deleted, choose “Privacy request” as the topic. See the Privacy Policy for details.'] },
    ],
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    description: 'How ClimateFlowSystems collects, uses and protects information, including cookies, advertising, comments and your choices.',
    sections: [
      { h: 'Last updated', p: [UPDATED + '.'] },
      { h: 'Information we collect', p: ['Server logs: our hosting provider (Vercel) processes IP addresses, browser type and pages requested to deliver and secure the site.', 'Comments: if you submit a comment we store your name, comment text, the page, and a one-way hash of your email address. Your email address itself is not published. We store a salted hash of your IP address for an hour to limit spam.', 'Messages: if you use the contact form or send a private message from a page, we store your name, email address, message and the page you sent it from, so that we can reply. Messages are never published.', 'Page feedback: if you rate a page as helpful or not helpful, we store only the page and the vote; an optional written note is stored with the page and the date, without your name. Your browser remembers that you voted on that page so the buttons show your choice.', 'Calculators run entirely in your browser; values you enter are not sent to us.', ...ANALYTICS_TEXT] },
      { h: 'Advertising and cookies', p: ['We use Google AdSense to show ads. Google and its partners use cookies and similar technologies to serve and measure ads, including ads based on your prior visits to this and other websites. You can opt out of personalized advertising at Google’s Ads Settings (adssettings.google.com), and learn how Google uses information from sites that use its services at policies.google.com/technologies/partner-sites.', 'Visitors in the European Economic Area, the United Kingdom and Switzerland are shown a consent message from a Google-certified consent management platform before personalized ads or non-essential cookies are used.'] },
      { h: 'How we use information', p: ['To operate and secure the site, moderate comments, answer messages, improve pages using reader feedback, prevent spam, and understand aggregate usage. We do not sell personal information.'] },
      { h: 'Storage and retention', p: ['Comments, messages and feedback are stored with our database provider on our behalf. Approved comments stay with the page they were posted on. Messages and feedback notes are kept only as long as needed to reply or to improve the page, and older entries are removed automatically. You can ask us to delete anything you sent.'] },
      { h: 'Your choices and rights', p: ['You can block or delete cookies in your browser. Depending on where you live (for example California, other US states, the EEA or UK) you may have rights to access, delete or correct personal information and to opt out of certain processing. Contact ' + EMAIL + ' to exercise them.'] },
      { h: 'Children', p: ['This site is not directed to children under 13, and we do not knowingly collect their personal information.'] },
      { h: 'Contact', p: ['ClimateFlowSystems engineering team. Email: ' + EMAIL + '.'] },
    ],
  },
  terms: {
    title: 'Terms of Use',
    description: 'Terms that govern use of ClimateFlowSystems content, calculators, comments and feedback.',
    intro: 'By using ClimateFlowSystems.com you agree to these terms. If you do not agree, please do not use the site.',
    sections: [
      { h: 'Last updated', p: [UPDATED + '.'] },
      { h: 'Use of content', p: ['Content is provided for personal, educational use. You may quote short passages with attribution and a link to the page. Do not republish full articles, diagrams, tables, photographs or calculators, or use them to train or feed automated systems, without written permission.'] },
      { h: 'Calculators', p: ['Calculators provide estimates based on stated formulas and assumptions. They do not replace a load calculation, design or inspection by a qualified professional. You are responsible for verifying results and for any design, purchase or installation decision.'] },
      { h: 'Comments, messages and feedback', p: ['By posting a comment you grant us a non-exclusive license to display it with the page. Comments are reviewed before publication; we may edit, decline or remove comments that are off-topic, abusive, promotional, unlawful, misleading or that include personal information. Do not post anything you do not have the right to share. Private messages and feedback are used to answer you and to improve the site and are never published.'] },
      { h: 'Acceptable use', p: ['Do not attempt to disrupt the site, scrape it at a rate that affects other visitors, submit automated or bulk comments, or use the forms to send advertising.'] },
      { h: 'Links to other sites', p: ['Guides cite standards bodies, government agencies and manufacturers. We are not responsible for the content or availability of other websites.'] },
      { h: 'Advertising', p: ['The site is supported by advertising served by Google AdSense. See the Advertising Disclosure and Privacy Policy.'] },
      { h: 'No warranty; limitation of liability', p: ['The site is provided “as is” and “as available”. We work to keep information accurate and current but make no warranty that it is complete or error-free. To the extent permitted by law, we are not liable for damages arising from use of the site or reliance on its content.'] },
      { h: 'Changes', p: ['We may update these terms. The date above shows the latest version, and continued use of the site means you accept the updated terms.'] },
      { h: 'Contact', p: ['Questions about these terms: ' + EMAIL + ' or the contact form.'] },
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    description: 'Educational-use, safety and professional-advice disclaimer for ClimateFlowSystems engineering guides and calculators.',
    sections: [
      { h: 'Educational information', p: ['ClimateFlowSystems publishes general engineering and educational information about heating, cooling, airflow, ventilation, indoor air quality and moisture control. It is not professional engineering, medical or legal advice for your specific situation, and reading it does not create a professional relationship.'] },
      { h: 'Safety', p: ['HVAC work can involve electricity, refrigerants, combustion gases and carbon monoxide. Refrigerant handling in the US requires EPA Section 608 certification; gas and electrical work must follow local codes and is often restricted to licensed professionals. When in doubt, hire a licensed contractor. If you suspect carbon monoxide or smell gas, leave the building and call your gas utility or emergency services from outside.'] },
      { h: 'Health information', p: ['Pages about indoor air quality, mold, allergens and pollutants summarize guidance from agencies such as the EPA, CDC and WHO. They are not medical advice. If you have symptoms or a health condition, talk to a doctor.'] },
      { h: 'Calculators and worked examples', p: ['Calculator results and worked examples use the formulas, typical values and assumptions shown on each page. Real equipment, buildings and climates differ, so use the results as estimates and confirm sizing with a proper load calculation and the manufacturer’s data.'] },
      { h: 'Costs and prices', p: ['Cost ranges are taken from the dated sources named on each page. Prices change with region, season, equipment and installer, so treat them as a guide and get written quotes.'] },
      { h: 'Brands and products', p: ['Brand and model information comes from manufacturer documents and certification directories. We do not claim hands-on testing unless a page says so, and mentioning a product is not an endorsement.'] },
      { h: 'Codes and standards', p: ['We summarize codes and standards accurately as of the date shown, but jurisdictions adopt different editions with amendments. Check with your local authority having jurisdiction.'] },
    ],
  },
  'advertising-disclosure': {
    title: 'Advertising Disclosure',
    description: 'How ClimateFlowSystems is funded and how advertising is kept separate from editorial content.',
    sections: [
      { h: 'How we are funded', p: ['ClimateFlowSystems is free to read. It is supported by display advertising served by Google AdSense. Ads are labeled “Advertisement”.'] },
      { h: 'Editorial independence', p: ['Advertisers do not choose, review or influence our content, and no page is written to promote an advertiser. Product and brand comparisons are based on published specifications, certification data and standards.'] },
      { h: 'Where ads appear', p: ['Ads are placed between sections of a page and in the sidebar. They are never placed inside calculators, data tables, navigation, comment forms or step-by-step instructions, and space is reserved for them so the page does not jump while you read.'] },
      { h: 'Cookies and personalization', p: ['Google may use cookies to show and measure ads. You can turn off personalized ads in Google’s Ads Settings. See our Privacy Policy for details and for the consent options shown to visitors in the EEA, UK and Switzerland.'] },
      { h: 'Affiliate links and sponsorship', p: ['We do not currently use affiliate links or accept sponsored articles. If that changes, pages containing them will say so near the top, and they will not change our recommendations.'] },
    ],
  },
  'editorial-policy': {
    title: 'Editorial Policy & Calculation Methodology',
    description: 'How ClimateFlowSystems researches, writes, verifies and updates HVAC engineering guides, calculators, photos and data.',
    intro: 'Every guide on ClimateFlowSystems is written to answer a real question completely, with numbers you can check and sources you can follow. This page explains how.',
    sections: [
      { h: 'Sources', p: ['We rely on primary sources: ASHRAE handbooks and standards, ACCA manuals, AHRI, HVI and AHAM certification programs, ENERGY STAR, the US Department of Energy and EPA, the International Residential and Mechanical Codes, NFPA and UL standards, peer-reviewed studies and manufacturer documentation. Every technical page lists its references by name.'] },
      { h: 'How a guide is written', p: ['Each topic starts from the questions people actually ask about it. The team drafts the guide from the primary sources, adds the tables, formulas and diagrams needed to answer those questions fully, and states limits and safety warnings where they apply. Before publication the draft is checked line by line against its sources, and figures are recalculated.'] },
      { h: 'Computed and published data', p: ['Tables and charts that we calculate ourselves, from standard equations or property libraries such as CoolProp, carry a Computed tag and state the method and assumptions. Values copied from a standard, agency or manufacturer carry a Published tag and name the source. Worked examples are labeled as examples and use typical values.'] },
      { h: 'Calculators', p: ['Each calculator states its formula, constants, units and limits. The underlying functions are covered by automated tests that check them against worked examples and published values before every release, and inputs outside a formula’s valid range are rejected rather than guessed.'] },
      { h: 'Photographs and diagrams', p: ['Photographs on guide pages are original images created for this site and checked for technical accuracy: correct equipment, connections and procedures. They show typical equipment and work, not a specific customer’s home or a product test. Diagrams and charts are drawn from the data on the page.'] },
      { h: 'Product content', p: ['Equipment and brand pages are research-based, using manufacturer specifications and certification directories. We say so plainly and never claim hands-on testing that did not happen.'] },
      { h: 'Updates and corrections', p: ['Pages show their last-updated date. We review pages when codes, standards or federal efficiency rules change, and we act on reader feedback: every page has a helpful/not helpful vote, comments and a private message option. Reported errors are checked against the cited sources and corrected promptly.'] },
      { h: 'Use of AI tools', p: ['Drafting and image tools may assist our team. Every page, figure and image is checked against the cited sources before publication.'] },
    ],
  },
};
