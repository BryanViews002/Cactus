'use client';

import Link from 'next/link';
import styles from './Footer.module.css';

const QUICK_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/reservations', label: 'Reservations' },
  { href: '/about', label: 'Our Story' },
];

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.07 13a19.79 19.79 0 01-3.07-8.67A2 2 0 013 2.22h3a2 2 0 012 1.72c.13 1.02.37 2.03.72 3a2 2 0 01-.45 2.11L7.09 10a16 16 0 006.91 6.91l1.27-1.27a2 2 0 012.11-.45c.97.35 1.98.59 3 .72a2 2 0 011.72 2.01z"/>
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        {/* Column 1 — Brand */}
        <div className={styles.brand}>
          <div className={styles.logoName}>CACTUS</div>
          <div className={styles.logoSub}>Lagos &middot; Est. 1998</div>
          <p className={styles.tagline}>&ldquo;Where Lagos Comes to Breathe&rdquo;</p>
          <p>
            For over two decades, Cactus Restaurant has been Victoria Island&apos;s most beloved waterfront dining destination. From fresh-baked pastries at dawn to candlelit dinners overlooking the lagoon, we are woven into the fabric of Lagos life.
          </p>
        </div>

        {/* Column 2 — Quick Links */}
        <div className={styles.quickLinks}>
          <div className={styles.colTitle}>Navigate</div>
          <ul>
            {QUICK_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
          <a
            href="https://www.instagram.com/cactuslagos"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            <InstagramIcon />
            @cactuslagos &mdash; 34K followers
          </a>
        </div>

        {/* Column 3 — Contact */}
        <div className={styles.contact}>
          <div className={styles.colTitle}>Find Us</div>

          <div className={styles.contactItem}>
            <span className={styles.contactIcon}><MapPinIcon /></span>
            <div className={styles.contactText}>
              <strong>Address</strong>
              20&ndash;24 Ozumba Mbadiwe Street,<br />
              Victoria Island, Lagos
            </div>
          </div>

          <div className={styles.contactItem}>
            <span className={styles.contactIcon}><PhoneIcon /></span>
            <div className={styles.contactText}>
              <strong>Dining</strong>
              0802 777 7666<br />
              0805 877 7666
            </div>
          </div>

          <div className={styles.contactItem}>
            <span className={styles.contactIcon}><PhoneIcon /></span>
            <div className={styles.contactText}>
              <strong>Reservations</strong>
              0807 377 7666
            </div>
          </div>

          <div className={styles.contactItem}>
            <span className={styles.contactIcon}><ClockIcon /></span>
            <div className={styles.contactText}>
              <strong>Hours</strong>
              Monday &ndash; Sunday<br />
              7:30 AM &ndash; 10:00 PM
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottomBar}>
        <span className={styles.copyright}>
          &copy; 2025 Cactus Restaurant Lagos. All rights reserved.
        </span>
        <span className={styles.since}>
          Victoria Island&rsquo;s Finest Since 1998
        </span>
      </div>
    </footer>
  );
}
