import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Script from 'next/script';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BackToTop } from '@/components/BackToTop';
import { PageFeedback } from '@/components/PageFeedback';
import { JsonLd } from '@/components/JsonLd';
import { Analytics } from '@/components/Analytics';
import { INDEXABLE, SITE } from '@/lib/site';
import { organizationLd, websiteLd } from '@/lib/seo';

// Inter (SIL OFL 1.1) is self-hosted so builds never depend on an external font host.
const inter = localFont({ src: '../fonts/InterVariable-latin.woff2', weight: '100 900', display: 'swap', variable: '--font-inter' });
const ADSENSE = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — HVAC, Airflow & Ventilation Engineering Guides`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: { siteName: SITE.name, locale: 'en_US', type: 'website' },
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#0E2A47', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={inter.variable}>
      <body style={{ fontFamily: 'var(--font-inter), var(--font)' }}>
        <JsonLd data={organizationLd()} />
        <JsonLd data={websiteLd()} />
        <Header />
        <main id="main">{children}<PageFeedback /></main>
        <Footer />
        <BackToTop />
        <Analytics />
        {ADSENSE && (
          <Script id="adsense" async strategy="afterInteractive" crossOrigin="anonymous" src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE}`} />
        )}
      </body>
    </html>
  );
}
