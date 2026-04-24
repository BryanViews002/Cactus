'use client';

import AnimatedText from '@/components/AnimatedText/AnimatedText';
import ReservationForm from '@/components/ReservationForm/ReservationForm';
import styles from './ReservationsPage.module.css';

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.07 13a19.79 19.79 0 01-3.07-8.67A2 2 0 013 2.22h3a2 2 0 012 1.72c.13 1.02.37 2.03.72 3a2 2 0 01-.45 2.11L7.09 10a16 16 0 006.91 6.91l1.27-1.27a2 2 0 012.11-.45c.97.35 1.98.59 3 .72a2 2 0 011.72 2.01z"/>
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  );
}

export default function ReservationsPageClient() {
  return (
    <section className={styles.wrapper}>
      {/* Left Panel — Info */}
      <div className={styles.leftPanel}>
        <div className={styles.leftInner}>
          <span className="section-label">Plan Your Visit</span>
          <h1 className={styles.heading}>
            <AnimatedText text="Reserve Your Table" immediate className={styles.headingText} />
          </h1>
          <p className={styles.sub}>
            Join us for a meal that will stay with you long after you&apos;ve left the table.
            Call directly for same-day reservations, or fill in the form to book ahead.
          </p>

          {/* Phone contacts */}
          <div className={styles.contactCards}>
            <div className={styles.contactCard}>
              <div className={styles.contactCardIcon}><PhoneIcon /></div>
              <div>
                <div className={styles.contactCardLabel}>Dining Line</div>
                <div className={styles.contactCardValue}>0802 777 7666</div>
                <div className={styles.contactCardValue}>0805 877 7666</div>
              </div>
            </div>
            <div className={styles.contactCard}>
              <div className={styles.contactCardIcon}><PhoneIcon /></div>
              <div>
                <div className={styles.contactCardLabel}>Reservations</div>
                <div className={styles.contactCardValue}>0807 377 7666</div>
              </div>
            </div>
          </div>

          {/* Address + hours */}
          <div className={styles.infoBlock}>
            <div className={styles.infoRow}>
              <span className={styles.infoIcon}><MapPinIcon /></span>
              <div>
                <div className={styles.infoLabel}>Address</div>
                <div className={styles.infoValue}>
                  20&ndash;24 Ozumba Mbadiwe Street,<br />Victoria Island, Lagos
                </div>
              </div>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoIcon}><ClockIcon /></span>
              <div>
                <div className={styles.infoLabel}>Hours</div>
                <div className={styles.infoValue}>Monday &ndash; Sunday, 7:30 AM &ndash; 10:00 PM</div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className={styles.mapWrap}>
            <iframe
              src="https://www.google.com/maps?q=20+Ozumba+Mbadiwe+Street+Victoria+Island+Lagos&output=embed"
              width="100%"
              height="240"
              style={{
                border: '1px solid rgba(200,169,110,0.15)',
                filter: 'grayscale(0.4) sepia(0.15) brightness(0.85)',
                display: 'block',
              }}
              loading="lazy"
              title="Cactus Restaurant Location"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className={styles.rightPanel}>
        <div className={styles.rightInner}>
          <h2 className={styles.formTitle}>Book a Table</h2>
          <p className={styles.formSub}>
            We&apos;ll call to confirm your reservation within 30 minutes.
          </p>
          <ReservationForm />
        </div>
      </div>
    </section>
  );
}
