import type { Metadata } from 'next';
import MenuPageClient from './MenuPageClient';

export const metadata: Metadata = {
  title: 'Menu',
  description:
    'Explore the full Cactus Restaurant menu — from hearty Nigerian breakfasts and artisan pastries to wood-fired pizzas, grilled seafood platters, and decadent desserts.',
};

export default function Page() {
  return <MenuPageClient />;
}
