'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AnimatedText from '@/components/AnimatedText/AnimatedText';
import ParticleCanvas from '@/components/ParticleCanvas/ParticleCanvas';
import WaterRipple from '@/components/WaterRipple/WaterRipple';
import ScrollReveal from '@/components/ScrollReveal/ScrollReveal';
import styles from './HomePage.module.css';

/* ─── Counter Hook ──────────────────────────────────────── */
function useCounter(target: number, duration = 1800, suffix = '') {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - t, 3);
            setCount(Math.round(ease * target));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { ref, display: count.toLocaleString() + suffix };
}

/* ─── Ripple handler ────────────────────────────────────── */
function useRipple() {
  return (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const span = document.createElement('span');
    const size = Math.max(rect.width, rect.height) * 2;
    span.className = 'ripple';
    span.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px;`;
    el.appendChild(span);
    setTimeout(() => span.remove(), 700);
  };
}

/* ─── Stats Item ─────────────────────────────────────────── */
function StatItem({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) {
  const { ref, display } = useCounter(value, 1800, suffix);
  return (
    <div ref={ref} className={styles.statItem}>
      <div className={styles.statNumber}>{display}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
}

/* ─── Occasion Card ─────────────────────────────────────── */
interface OccasionCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
  delay: number;
}

function OccasionCard({ icon, title, desc, delay }: OccasionCardProps) {
  const ripple = useRipple();
  return (
    <ScrollReveal delay={delay}>
      <div className={styles.occasionCard} onMouseEnter={ripple}>
        <div className={styles.cardIcon}>{icon}</div>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDesc}>{desc}</p>
        <Link href="/reservations" className={styles.cardLink}>Reserve &rarr;</Link>
      </div>
    </ScrollReveal>
  );
}

/* ─── Dish Card ─────────────────────────────────────────── */
function DishCard({ name, price, desc, gradient }: { name: string; price: string; desc: string; gradient: string }) {
  const ripple = useRipple();
  return (
    <div className={styles.dishCard} onMouseEnter={ripple}>
      <div className={styles.dishImage} style={{ background: gradient }} />
      <div className={styles.dishInfo}>
        <h3 className={styles.dishName}>{name}</h3>
        <p className={styles.dishDesc}>{desc}</p>
        <span className={styles.dishPrice}>{price}</span>
      </div>
    </div>
  );
}

/* ─── Main Page ─────────────────────────────────────────── */
export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <>
      {/* ── HERO ────────────────────────────────────────── */}
      <section ref={heroRef} className={styles.hero}>
        <motion.div className={styles.heroBg} style={{ y: bgY }} />
        <ParticleCanvas />
        <div className={styles.heroNoise} aria-hidden="true" />

        <div className={styles.heroContent}>

          <h1 className={styles.heroHeading}>
            <AnimatedText text="Where Lagos" immediate className={styles.heroLine} />
            <br />
            <AnimatedText text="Comes to" immediate delay={160} className={styles.heroLine} />
            <br />
            <AnimatedText text="Breathe" immediate delay={320} goldWord="Breathe" className={styles.heroLine} />
          </h1>

          <motion.p
            className={styles.heroSub}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
          >
            26 years of waterfront dining, homemade pastries, and the freshest seafood on the island.
          </motion.p>

          <motion.div
            className={styles.locationBadge}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
            style={{ marginBottom: '44px' }}
          >
            <span className={styles.badgeLine} />
            Victoria Island &middot; Lagos, Nigeria
            <span className={styles.badgeLine} />
          </motion.div>

          <motion.div
            className={styles.heroCta}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 0.7 }}
          >
            <Link href="/reservations" className="btn-primary">Book a Table</Link>
            <Link href="/menu" className="btn-outline">Explore Menu</Link>
          </motion.div>

          <div className={styles.scrollIndicator} aria-hidden="true">
            <div className={styles.scrollLine} />
            <div className={styles.scrollChevron}>
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>

        <WaterRipple height={140} />
      </section>

      {/* ── STATS STRIP ─────────────────────────────────── */}
      <section className={styles.stats}>
        <div className={styles.statsGrid}>
          <StatItem value={26} label="Years on the Island" />
          <div className={styles.statDivider} />
          <StatItem value={4} label="TripAdvisor Rating" suffix=".0★" />
          <div className={styles.statDivider} />
          <StatItem value={7} label="of 436 Lagos Restaurants" suffix="" />
          <div className={styles.statDivider} />
          <StatItem value={34} label="Instagram Followers" suffix="K" />
        </div>
      </section>

      {/* ── SIGNATURE EXPERIENCE ────────────────────────── */}
      <section className={styles.experience}>
        <div className={styles.experienceGrid}>
          {/* Left */}
          <div className={styles.experienceLeft}>
            <ScrollReveal>
              <span className="section-label">The Cactus Experience</span>
              <h2 className={styles.expHeading}>
                <AnimatedText text="A Lagos Institution, Reimagined" />
              </h2>
              <p className={styles.expPara}>
                Step through our doors and the city dissolves. Since 1998, Cactus Restaurant has been the
                place Lagosians have come to mark the moments that matter — birthdays on the terrace, first
                dates by the water, Sunday brunches that stretch long into the afternoon. We are not merely a
                restaurant; we are a chapter in the story of Victoria Island itself.
              </p>
              <p className={styles.expPara}>
                The lagoon has always been our muse. Our tables are arranged so that every seat carries a
                whisper of the water — the gentle lap of waves against the shoreline, the amber light of the
                setting sun fragmenting across the surface. Inside, a warm contemporary interior wraps guests
                in the quiet luxury of forest tones, aged brass, and hand-selected art from Nigerian makers.
              </p>
              <p className={styles.expPara}>
                In 2024, we reimagined Cactus for a new generation without losing a single thread of what
                made us beloved. A refreshed menu celebrates bold international flavours alongside the
                homegrown comfort of Nigerian classics. Our in-house bakery — fragrant with croissants at
                dawn — has become a destination in its own right. And for the little ones, a dedicated
                playground means families can linger long after the last dessert plate is cleared.
              </p>
              <hr className="gold-hr" />
              <div className={styles.pills}>
                <span className="pill">Lagoon-Side Dining</span>
                <span className="pill">Family Friendly</span>
              </div>
            </ScrollReveal>
          </div>

          {/* Right — CSS lagoon art */}
          <ScrollReveal delay={200}>
            <div className={styles.lagoonArt}>
              <div className={styles.lagoonSky} />
              <div className={styles.lagoonWater}>
                <div className={styles.lagoonShimmer} />
              </div>
              <div className={styles.lagoonHorizon} />
              <div className={styles.lagoonWatermark}>Since 1998</div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── OCCASIONS ───────────────────────────────────── */}
      <section className={styles.occasions}>
        <div className="container">
          <ScrollReveal>
            <h2 className={styles.sectionHeading}>Every Occasion, Perfectly Set</h2>
          </ScrollReveal>
          <div className={styles.occasionsGrid}>
            <OccasionCard
              delay={0}
              title="Waterfront Dining"
              desc="Dine with the Lagos Lagoon as your backdrop. Whether at dusk with the water glowing amber, or under the cool relief of evening stars, our terrace is Victoria Island's most sought-after seat."
              icon={
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 27c3-4 6-4 9 0s6 4 9 0 6-4 9 0"/>
                  <path d="M3 21c3-4 6-4 9 0s6 4 9 0 6-4 9 0"/>
                  <circle cx="18" cy="10" r="5"/>
                  <path d="M18 15v4"/>
                </svg>
              }
            />
            <OccasionCard
              delay={150}
              title="Family & Kids"
              desc="We built Cactus for families. A dedicated children's playground, a menu that delights every age, and a team that genuinely loves hosting little guests alongside the grownups."
              icon={
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="3"/>
                  <circle cx="24" cy="8" r="3"/>
                  <path d="M6 28v-8a6 6 0 0112 0v8"/>
                  <path d="M18 28v-8a6 6 0 0112 0v8"/>
                </svg>
              }
            />
            <OccasionCard
              delay={300}
              title="Private Events"
              desc="From corporate luncheons to milestone birthday celebrations, our team handles every detail. Private dining arrangements, custom menus, and the kind of service that makes guests feel like the only people in Lagos."
              icon={
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="14" width="28" height="18" rx="2"/>
                  <path d="M12 14V10a6 6 0 0112 0v4"/>
                  <circle cx="18" cy="23" r="2"/>
                </svg>
              }
            />
          </div>
        </div>
      </section>

      {/* ── MENU PREVIEW ────────────────────────────────── */}
      <section className={styles.menuPreview}>
        <div className="container">
          <div className={styles.menuPreviewHead}>
            <ScrollReveal>
              <h2 className={styles.sectionHeading} style={{ margin: 0 }}>A Taste of What Awaits</h2>
            </ScrollReveal>
            <Link href="/menu" className={styles.viewMenuLink}>View Full Menu &rarr;</Link>
          </div>

          <div className={styles.dishGrid}>
            <DishCard
              name="Surf & Turf Burger"
              price="₦10,500"
              desc="Prime beef patty topped with a grilled tiger prawn, garlic aioli, and caramelised onion on a toasted brioche bun."
              gradient="linear-gradient(145deg, #1B2B1F 0%, #2E4A32 40%, #C8A96E22 100%)"
            />
            <DishCard
              name="Molten Chocolate Cake"
              price="₦5,800"
              desc="Warm dark-chocolate fondant with a liquid centre, served with house-made vanilla bean ice cream and salted caramel dust."
              gradient="linear-gradient(145deg, #1A1008 0%, #3D2010 50%, #C8A96E18 100%)"
            />
            <DishCard
              name="Grilled Seafood Platter"
              price="₦18,500"
              desc="Tiger prawns, calamari, snapper fillet, and lobster tail — all grilled over charcoal and served with herbed butter and lagoon salad."
              gradient="linear-gradient(145deg, #0D2828 0%, #1A3A3A 50%, #4A7050 100%)"
            />
            <DishCard
              name="Eggs Benedict"
              price="₦4,200"
              desc="Free-range poached eggs on house-baked English muffins with silky hollandaise sauce and our slow-cured salmon from the bakery counter."
              gradient="linear-gradient(145deg, #1B2B1F 0%, #111D14 40%, #DFC28E22 100%)"
            />
          </div>
        </div>
      </section>

      {/* ── REVIEWS ─────────────────────────────────────── */}
      <section className={styles.reviews}>
        <div className="container">
          <ScrollReveal>
            <div className={styles.ratingBlock}>
              <div className={styles.ratingNumber}>4.0</div>
              <div className={styles.stars}>★★★★☆</div>
              <div className={styles.ratingSource}>Travelers&rsquo; Choice &mdash; TripAdvisor &middot; #7 of 436 Restaurants in Lagos</div>
            </div>
          </ScrollReveal>

          <div className={styles.reviewsGrid}>
            {[
              {
                text: 'Genuinely one of the most beautiful dining settings in Lagos. The lagoon view at sunset is something you carry home with you. The seafood platter was extraordinary.',
                name: 'Adaeze O.',
                initials: 'AO',
              },
              {
                text: 'Cactus is where we come for every family celebration. The staff remember your name, the food is always consistent, and the playground keeps the children happy for hours.',
                name: 'Femi & Bisi A.',
                initials: 'FA',
              },
              {
                text: 'The brunch menu is exceptional. Fresh croissants, perfect hollandaise, and a mimosa overlooking the water. There is nowhere else like this in Lagos. Period.',
                name: 'Tunde M.',
                initials: 'TM',
              },
            ].map((r, i) => (
              <ScrollReveal key={i} delay={i * 120}>
                <div className={styles.reviewCard}>
                  <div className={styles.reviewQuote}>&ldquo;</div>
                  <p className={styles.reviewText}>{r.text}</p>
                  <div className={styles.reviewAuthor}>
                    <div className={styles.reviewAvatar}>{r.initials}</div>
                    <span className={styles.reviewName}>{r.name}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── LAGOON CTA ──────────────────────────────────── */}
      <section className={styles.lagoonCta}>
        <div className={styles.lagoonGlow} aria-hidden="true" />
        <div className={styles.lagoonCtaContent}>
          <ScrollReveal>
            <h2 className={styles.lagoonCtaHeading}>
              Come for the Food.<br />Stay for the View.
            </h2>
            <p className={styles.lagoonCtaSub}>
              Open daily 7:30 AM &ndash; 10:00 PM &middot; 20&ndash;24 Ozumba Mbadiwe Street, Victoria Island
            </p>
            <Link href="/reservations" className="btn-primary">Reserve Your Table</Link>
          </ScrollReveal>
        </div>
        <WaterRipple height={120} />
      </section>
    </>
  );
}
