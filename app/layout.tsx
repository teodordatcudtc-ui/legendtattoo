import type { Metadata } from 'next';
import { Cinzel_Decorative, DM_Sans } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const display = Cinzel_Decorative({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-display',
});

const body = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://legendtattoo.ro'),
  title: {
    default: 'Legend Tattoo Bucharest | Salon de tatuaje',
    template: '%s | Legend Tattoo Bucharest',
  },
  description:
    'Legend Tattoo Bucharest – salon de tatuaje în București. Design custom, realism, blackwork, cover-up. Programări la Strada Nerva Traian 27.',
  keywords: ['tatuaj', 'București', 'Legend Tattoo', 'salon tatuaje', 'tatuaje custom'],
  openGraph: {
    type: 'website',
    locale: 'ro_RO',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen flex flex-col font-body antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
