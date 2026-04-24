'use client';

import { useState } from 'react';
import AnimatedText from '@/components/AnimatedText/AnimatedText';
import Lightbox from '@/components/Lightbox/Lightbox';
import styles from './GalleryPage.module.css';

interface GalleryItem {
  label: string;
  height: number;
  gradient: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  { label: 'The Lagoon View', height: 380, gradient: 'linear-gradient(170deg, #0D2828 0%, #1A3A3A 40%, #2E4A32 100%)' },
  { label: 'Waterfront Terrace', height: 260, gradient: 'linear-gradient(150deg, #1B2B1F 0%, #111D14 50%, #1A3A3A 100%)' },
  { label: 'Sunday Brunch', height: 320, gradient: 'linear-gradient(135deg, #2A1A0A 0%, #3D2510 40%, #C8A96E18 100%)' },
  { label: 'Molten Chocolate Cake', height: 420, gradient: 'linear-gradient(160deg, #1A0A05 0%, #3D1008 50%, #7A3010 100%)' },
  { label: 'Surf & Turf', height: 240, gradient: 'linear-gradient(140deg, #1B2B1F 0%, #0D2828 50%, #C8A96E14 100%)' },
  { label: 'The Bar', height: 360, gradient: 'linear-gradient(170deg, #0B1410 0%, #1B2B1F 45%, #2E4A32 100%)' },
  { label: 'Grilled Seafood', height: 280, gradient: 'linear-gradient(145deg, #0D2828 0%, #1A4040 50%, #C8A96E10 100%)' },
  { label: 'Family Corner', height: 400, gradient: 'linear-gradient(160deg, #1B2B1F 0%, #2E4A32 40%, #4A7050 100%)' },
  { label: 'Date Night Setup', height: 220, gradient: 'linear-gradient(135deg, #1A0808 0%, #2E1010 50%, #C8A96E20 100%)' },
  { label: 'Cactus Bakery', height: 340, gradient: 'linear-gradient(150deg, #1F1508 0%, #3D2A10 40%, #DFC28E20 100%)' },
  { label: 'Kids Playground', height: 260, gradient: 'linear-gradient(140deg, #1B2B1F 0%, #2E4A32 50%, #4A7050 100%)' },
  { label: 'Private Dining', height: 380, gradient: 'linear-gradient(165deg, #0B1410 0%, #1B2B1F 40%, #1A3A3A 100%)' },
];

export default function GalleryPageClient() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);

  return (
    <>
      {/* Header */}
      <section className={styles.header}>
        <div className={styles.headerBg} />
        <div className={styles.headerContent}>
          <h1 className={styles.heading}>
            <AnimatedText text="12 Moments at Cactus" immediate className={styles.headingText} />
          </h1>
          <a
            href="https://www.instagram.com/cactuslagos"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.instaLink}
          >
            @cactuslagos on Instagram &mdash; Follow for daily updates
          </a>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className={styles.gallery}>
        <div className={styles.masonryGrid}>
          {GALLERY_ITEMS.map((item, i) => (
            <div
              key={i}
              className={styles.galleryItem}
              style={{ height: `${item.height}px` }}
              onClick={() => openLightbox(i)}
              role="button"
              aria-label={`Open ${item.label}`}
              tabIndex={0}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') openLightbox(i); }}
            >
              <div
                className={styles.itemBg}
                style={{ background: item.gradient }}
              />
              <div className={styles.itemOverlay} />
              <span className={styles.itemLabel}>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox onClose={closeLightbox}>
          <div
            style={{
              width: '100%',
              height: '70vh',
              background: GALLERY_ITEMS[lightboxIndex].gradient,
              borderRadius: '2px',
            }}
          />
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '12px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--cream)',
              textAlign: 'center',
              marginTop: '16px',
            }}
          >
            {GALLERY_ITEMS[lightboxIndex].label}
          </p>
        </Lightbox>
      )}
    </>
  );
}
