import Script from 'next/script';
import { INDEXABLE } from '@/lib/site';

/**
 * Site analytics, switched on only by environment variables and only on the production domain
 * (INDEXABLE), so previews never send data.
 *
 * - NEXT_PUBLIC_GA_ID       Google Analytics 4 measurement ID (G-XXXXXXXXXX), loaded with gtag.js.
 * - NEXT_PUBLIC_GTM_ID      Google Tag Manager container ID (GTM-XXXXXXX), optional. If you use it,
 *                           do not also add a GA4 tag inside the container, or page views count twice.
 * - NEXT_PUBLIC_CLARITY_ID  Microsoft Clarity project ID, optional.
 *
 * Consent: Google consent mode v2 defaults are set before any Google tag loads. Visitors in the
 * EEA, the UK and Switzerland default to "denied" for every storage type (no analytics or ad
 * cookies) until a consent banner grants it; everyone else defaults to "granted". Google applies
 * the region list from the visitor's IP. Clarity has no such switch here, so it is not loaded for
 * browsers whose time zone is in Europe until a consent banner exists.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;
export const ANALYTICS_ON = INDEXABLE && Boolean(GA_ID || GTM_ID || CLARITY_ID);

const CONSENT_REGIONS = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IS', 'IE', 'IT', 'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'GB', 'CH'];
const ID_RE = /^[A-Za-z0-9-]+$/;
const safe = (v?: string) => (v && ID_RE.test(v) ? v : undefined);

export function Analytics() {
  if (!INDEXABLE) return null;
  const ga = safe(GA_ID), gtm = safe(GTM_ID), clarity = safe(CLARITY_ID);
  if (!ga && !gtm && !clarity) return null;
  const google = Boolean(ga || gtm);
  const denied = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' };
  const granted = { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' };
  const consent = [
    'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}',
    `gtag('consent','default',${JSON.stringify({ ...denied, region: CONSENT_REGIONS })});`,
    `gtag('consent','default',${JSON.stringify(granted)});`,
    ga ? `gtag('js',new Date());gtag('config','${ga}');` : '',
    gtm ? `dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});` : '',
  ].join('');
  return (
    <>
      {google && <Script id="consent-and-gtag" strategy="afterInteractive">{consent}</Script>}
      {ga && <Script id="gtag-js" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />}
      {gtm && <Script id="gtm-js" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtm.js?id=${gtm}`} />}
      {clarity && (
        <Script id="clarity" strategy="lazyOnload">
          {`try{if(!/^(Europe|Atlantic\\/(Canary|Madeira|Azores|Reykjavik|Faroe))\\//.test(Intl.DateTimeFormat().resolvedOptions().timeZone||'')){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarity}");}}catch(e){}`}
        </Script>
      )}
    </>
  );
}
