import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import '../styles/globals.css';
import Nav from '@/components/Nav/Nav';
import Footer from '@/components/Footer/Footer';
import CurtainTransition from '@/components/CurtainTransition/CurtainTransition';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-heading-var',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-body-var',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | Cactus Restaurant Lagos',
    default: 'Cactus Restaurant Lagos — Where Lagos Comes to Breathe',
  },
  description:
    'Victoria Island\'s most beloved waterfront dining destination since 1998. International and Nigerian cuisine, fresh seafood, homemade pastries, and lagoon-side views.',
  keywords: ['Cactus Restaurant', 'Lagos', 'Victoria Island', 'waterfront dining', 'Nigerian restaurant', 'seafood Lagos'],
  openGraph: {
    title: 'Cactus Restaurant Lagos',
    description: 'Where Lagos Comes to Breathe. 26 years of waterfront dining on Victoria Island.',
    locale: 'en_NG',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        <CurtainTransition />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
