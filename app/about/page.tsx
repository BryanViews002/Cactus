import type { Metadata } from 'next';
import AboutPageClient from './AboutPageClient';

export const metadata: Metadata = {
  title: 'Our Story',
  description:
    'Born on the Lagos Lagoon in 1998, Cactus Restaurant has grown into Victoria Island\'s most beloved dining institution. Discover our 26-year story.',
};

export default function Page() {
  return <AboutPageClient />;
}
