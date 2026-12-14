import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppFab } from '@/components/WhatsAppFab';
import { JsonLd } from '@/components/JsonLd';
import { SITE } from '@/lib/site';
import { SITE_URL, KEYWORDS, businessJsonLd } from '@/lib/seo';
import './globals.css';

const sans = localFont({
  src: [
    { path: './fonts/montserrat-latin-400-normal.woff2', weight: '400' },
    { path: './fonts/montserrat-latin-500-normal.woff2', weight: '500' },
    { path: './fonts/montserrat-latin-600-normal.woff2', weight: '600' },
    { path: './fonts/montserrat-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--ff-sans',
  display: 'swap',
});
const display = localFont({ src: './fonts/marcellus-latin-400-normal.woff2', weight: '400', variable: '--ff-display', display: 'swap' });
const script = localFont({ src: './fonts/kaushan-script-latin-400-normal.woff2', weight: '400', variable: '--ff-script', display: 'swap' });

const TITLE = 'Finca Paraíso · Camping, glamping y pasadías en la Presa Rincón, Bonao';
const DESCRIPTION = 'Proyecto ecológico de camping, glamping y pasadías a orillas de la Presa Rincón en Jayaco, Bonao, República Dominicana. Kayak, pesca, fogata y cocina a leña. Reserva por WhatsApp.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s · ${SITE.name}` },
  description: DESCRIPTION,
  applicationName: SITE.name,
  keywords: KEYWORDS,
  category: 'travel',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'es_DO', siteName: SITE.name, url: '/', title: TITLE, description: DESCRIPTION },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  formatDetection: { telephone: false, email: false, address: false },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
  other: { 'geo.region': 'DO-28', 'geo.placename': 'Jayaco, Bonao' },
};

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#1E3D23', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-DO" data-theme="light" className={`${sans.variable} ${display.variable} ${script.variable}`}>
      <body>
        <JsonLd data={businessJsonLd()} />
        <a className="skip" href="#contenido">Saltar al contenido</a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <WhatsAppFab />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
