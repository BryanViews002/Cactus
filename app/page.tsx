import type { Metadata } from 'next';
import HomePage from './HomePageClient';

export const metadata: Metadata = {
  title: 'Where Lagos Comes to Breathe',
  description:
    'Cactus Restaurant — Victoria Island\'s finest waterfront dining since 1998. International and Nigerian cuisine, fresh seafood, homemade pastries, and stunning lagoon-side views.',
};

export default function Page() {
  return <HomePage />;
}
