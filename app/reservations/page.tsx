import type { Metadata } from 'next';
import ReservationsPageClient from './ReservationsPageClient';

export const metadata: Metadata = {
  title: 'Reservations',
  description:
    'Reserve your table at Cactus Restaurant Lagos. Book online or call 0807 377 7666. Waterfront dining on Victoria Island, open daily 7:30 AM – 10:00 PM.',
};

export default function Page() {
  return <ReservationsPageClient />;
}
