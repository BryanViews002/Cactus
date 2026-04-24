import type { Metadata } from 'next';
import GalleryPageClient from './GalleryPageClient';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Visual moments from Cactus Restaurant Lagos — the lagoon terrace, signature dishes, Sunday brunch, and the warmth of 26 years of hospitality.',
};

export default function Page() {
  return <GalleryPageClient />;
}
