/**
 * Trust and compliance pages. Owner-supplied facts (Dec 2026): the site is run by the ClimateFlowSystems
 * engineering team, contact email contact@climateflowsystems.com, no public location or street address.
 */
const EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@climateflowsystems.com';
const UPDATED = 'December 20, 2026';

export type LegalPage = { title: string; description: string; sections: { h: string; p: string[] }[] };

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
    description: 'How to contact ClimateFlowSystems with corrections, questions or partnership inquiries.',
    sections: [
      { h: 'Email', p: ['Write to ' + EMAIL + '. We read every message; corrections to technical content are prioritized.'] },
      { h: 'Corrections', p: ['If you find an error, tell us the page URL, the statement, and the source that shows it is wrong. Verified corrections are made promptly and dated on the page.'] },
      { h: 'Technical questions', p: ['For questions about a specific article, include the page address so we can answer from the same sources the page cites. We cannot diagnose individual systems remotely.'] },
    ],
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    description: 'How ClimateFlowSystems collects, uses and protects information, including cookies, advertising, comments and your choices.',
    sections: [
      { h: 'Last updated', p: [UPDATED + '.'] },
      { h: 'Information we collect', p: ['Server logs: our hosting provider (Vercel) processes IP addresses, browser type and pages requested to deliver and secure the site.', 'Comments: if you submit a comment we store your name, comment text, the page, and a one-way hash of your email address. Your email address itself is not published. We store a salted hash of your IP address for an hour to limit spam.', 'Calculators run entirely in your browser; values you enter are not sent to us.'] },
      { h: 'Advertising and cookies', p: ['We use Google AdSense to show ads. Google and its partners use cookies and similar technologies to serve and measure ads, including ads based on your prior visits to this and other websites. You can opt out of personalized advertising at Google’s Ads Settings (adssettings.google.com), and learn how Google uses information from sites that use its services at policies.google.com/technologies/partner-sites.', 'Visitors in the European Economic Area, the United Kingdom and Switzerland are shown a consent message from a Google-certified consent management platform before personalized ads or non-essential cookies are used.'] },
      { h: 'How we use information', p: ['To operate and secure the site, moderate comments, prevent spam, and understand aggregate usage. We do not sell personal information.'] },
      { h: 'Your choices and rights', p: ['You can block or delete cookies in your browser. Depending on where you live (for example California, other US states, the EEA or UK) you may have rights to access, delete or correct personal information and to opt out of certain processing. Contact ' + EMAIL + ' to exercise them.'] },
      { h: 'Children', p: ['This site is not directed to children under 13, and we do not knowingly collect their personal information.'] },
      { h: 'Contact', p: ['ClimateFlowSystems engineering team. Email: ' + EMAIL + '.'] },
    ],
  },
  terms: {
    title: 'Terms of Use',
    description: 'Terms that govern use of ClimateFlowSystems content, calculators and comments.',
    sections: [
      { h: 'Use of content', p: ['Content is provided for personal, educational use. You may quote short passages with attribution and a link. Do not republish full articles, diagrams or calculators without written permission.'] },
      { h: 'Calculators', p: ['Calculators provide estimates based on stated formulas and assumptions. You are responsible for verifying results and for any design, purchase or installation decision.'] },
      { h: 'Comments', p: ['By posting a comment you grant us a license to display it. We may edit, decline or remove comments that are off-topic, abusive, promotional, unlawful or that include personal information. See the comment guidelines on each article.'] },
      { h: 'No warranty; limitation of liability', p: ['The site is provided “as is”. To the extent permitted by law, we are not liable for damages arising from use of the site or reliance on its content.'] },
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    description: 'Educational-use, safety and professional-advice disclaimer for ClimateFlowSystems engineering content.',
    sections: [
      { h: 'Educational information', p: ['ClimateFlowSystems publishes general engineering and educational information. It is not professional engineering, medical or legal advice for your specific situation.'] },
      { h: 'Safety', p: ['HVAC work can involve electricity, refrigerants, combustion gases and carbon monoxide. Refrigerant handling in the US requires EPA Section 608 certification; gas and electrical work must follow local codes and is often restricted to licensed professionals. When in doubt, hire a licensed contractor.'] },
      { h: 'Codes and standards', p: ['We summarize codes and standards accurately as of the date shown, but jurisdictions adopt different editions with amendments. Check with your local authority having jurisdiction.'] },
    ],
  },
  'advertising-disclosure': {
    title: 'Advertising Disclosure',
    description: 'How ClimateFlowSystems is funded and how advertising is kept separate from editorial content.',
    sections: [
      { h: 'How we are funded', p: ['ClimateFlowSystems is supported by display advertising served by Google AdSense. Ads are labeled “Advertisement”.'] },
      { h: 'Editorial independence', p: ['Advertisers do not choose, review or influence our content. Ads are never placed inside calculators, data tables, navigation or step-by-step instructions.'] },
      { h: 'Affiliate links', p: ['If we add affiliate links in the future, pages containing them will say so near the top, and the links will not change our recommendations.'] },
    ],
  },
  'editorial-policy': {
    title: 'Editorial Policy & Calculation Methodology',
    description: 'How ClimateFlowSystems researches, writes, verifies and updates HVAC engineering content and calculators.',
    sections: [
      { h: 'Sources', p: ['We rely on primary sources: ASHRAE handbooks and standards, ACCA manuals, AHRI, HVI and AHAM certification programs, ENERGY STAR, the US DOE and EPA, the International Residential Code, NFPA and UL standards, and manufacturer documentation. Every technical page lists its references.'] },
      { h: 'Calculators', p: ['Each calculator states its formula, constants, units and limits. The underlying functions are covered by automated tests that check them against worked examples and published values before every release.'] },
      { h: 'Product content', p: ['Equipment pages are research-based, using manufacturer specifications and certification directories. We say so plainly and never claim hands-on testing that did not happen.'] },
      { h: 'Updates and corrections', p: ['Pages show their last-updated date. We review pages when codes, standards or federal efficiency rules change, and correct errors promptly when readers report them.'] },
      { h: 'Use of AI tools', p: ['Drafting tools may assist our writers. Every page is checked against its cited sources before publication.'] },
    ],
  },
};
