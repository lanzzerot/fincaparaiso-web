import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppFab } from '@/components/WhatsAppFab';
import { SITE } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Finca Paraíso · Camping, glamping y pasadías en Bonao', template: '%s · Finca Paraíso' },
  description: 'Proyecto ecológico de camping, glamping y pasadías a la orilla de la presa en Jayaco, Bonao, República Dominicana. Kayak, pesca, fogata y cocina a leña.',
  openGraph: { type: 'website', locale: 'es_DO', siteName: 'Finca Paraíso', images: ['/img/hero-carpa.jpg'] },
};

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#1E3D23' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" data-theme="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Kaushan+Script&family=Marcellus&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
