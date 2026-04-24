'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import AnimatedText from '@/components/AnimatedText/AnimatedText';
import ScrollReveal from '@/components/ScrollReveal/ScrollReveal';
import WaterRipple from '@/components/WaterRipple/WaterRipple';
import styles from './AboutPage.module.css';

const TIMELINE = [
  {
    year: '1998',
    title: 'The Beginning',
    desc: 'Cactus Restaurant opens its doors on Ozumba Mbadiwe Street, Victoria Island. A modest waterfront spot with a big dream — to serve Lagos unforgettable food with a view of the lagoon.',
  },
  {
    year: '2010',
    title: 'A Lagos Institution',
    desc: 'Passed proudly to the next generation of the founding family, Cactus enters a new era. The menu deepens, the terrace expands, and the name becomes synonymous with celebration in Lagos.',
  },
  {
    year: '2019',
    title: 'The Revamp',
    desc: 'A complete restaurant transformation: new branding, a reimagined contemporary interior, an expanded international menu, a dedicated in-house bakery, and a children\'s playground for families.',
  },
  {
    year: '2024',
    title: 'Still Going Strong',
    desc: 'TripAdvisor Travelers\' Choice Award winner. Ranked #7 of 436 restaurants in Lagos. 34,000 Instagram followers. 26 years in, and Cactus has never been more beloved.',
  },
];

const VALUES = [
  {
    num: '01',
    title: 'Consistency',
    desc: 'Twenty-six years of showing up every single day, morning to evening, Monday to Sunday. Our guests know what to expect from us — excellence, every time.',
  },
  {
    num: '02',
    title: 'Freshness',
    desc: 'We source daily from Lagos markets and partner farms. Nothing sits. Our bakery fires before dawn so the croissants arrive at your table still warm.',
  },
  {
    num: '03',
    title: 'Family',
    desc: 'In the kitchen, in the dining room, and in every family that has chosen Cactus to mark their most precious moments. We are not just a restaurant — we are part of your story.',
  },
];

/* Timeline line draw component */
function TimelineLine() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setScale(1);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.timelineTrack} ref={ref}>
      <div
        className={styles.timelineLine}
        style={{ transform: `scaleY(${scale})`, transition: 'transform 1.4s cubic-bezier(0.4,0,0.2,1)' }}
      />
    </div>
  );
}

export default function AboutPageClient() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroHeading}>
            <AnimatedText text="Born on the Lagoon" immediate className={styles.heroLine} />
          </h1>
          <p className={styles.heroSub}>Victoria Island&apos;s most beloved dining institution</p>
        </div>
        <WaterRipple height={120} />
      </section>

      {/* Story Section */}
      <section className={styles.story}>
        <div className={styles.storyGrid}>
          {/* Left: Prose */}
          <div className={styles.storyLeft}>
            <ScrollReveal>
              <span className="section-label">Our Story</span>
              <h2 className={styles.storyHeading}>
                <AnimatedText text="26 Years, One Waterfront, Countless Memories" />
              </h2>
              <p className={styles.para}>
                It began in 1998 with a simple but audacious idea: a restaurant that would put the Lagos Lagoon at the heart of every meal. At a time when Victoria Island was still finding its identity as a dining destination, Cactus planted its flag on Ozumba Mbadiwe Street and declared that Nigerian hospitality, at its finest, deserved a world-class setting.
              </p>
              <p className={styles.para}>
                The founding family understood something fundamental — that food, at its best, is memory. That the scent of grilled seafood on an evening breeze, the sound of conversation carrying over still water, the quiet luxury of being entirely looked after, these are the things that bring people back. And back they came, year after year, generation after generation.
              </p>
              <p className={styles.para}>
                When the next generation took the reins in 2010, they carried that founding spirit forward while adding their own ambition. The menu grew bolder: international classics alongside Nigerian soul food, an in-house bakery producing croissants, sourdoughs, and pastries from before the sun rose. The terrace expanded. The wine list deepened. A children&apos;s playground appeared, because at Cactus, &ldquo;family-friendly&rdquo; is not a marketing phrase — it is a founding principle.
              </p>
              <p className={styles.para}>
                The 2019 revamp brought fresh walls, new art from Nigerian creators, and a reimagined brand that felt as current as it did timeless. In 2024, TripAdvisor named us a Travelers&apos; Choice Award winner and ranked us #7 of 436 restaurants in Lagos — not through gimmick or trend-chasing, but through the quiet discipline of consistency. We have never stopped caring. We never intend to.
              </p>
              <hr className="gold-hr" />
            </ScrollReveal>
          </div>

          {/* Right: CSS lagoon art with stats */}
          <ScrollReveal delay={200}>
            <div className={styles.storyArt}>
              <div className={styles.artSky} />
              <div className={styles.artWater}>
                <div className={styles.artShimmer} />
              </div>
              <div className={styles.artHorizon} />
              <div className={styles.artWatermark}>Since 1998</div>

              {/* Overlay stats */}
              <div className={styles.artStats}>
                {[
                  { val: '26', label: 'Years' },
                  { val: 'Family', label: 'Run' },
                  { val: 'Waterfront', label: 'Setting' },
                  { val: '2024', label: 'Revamped' },
                ].map(({ val, label }) => (
                  <div key={val} className={styles.artStat}>
                    <span className={styles.artStatVal}>{val}</span>
                    <span className={styles.artStatLabel}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Timeline */}
      <section className={styles.timelineSection}>
        <div className="container">
          <ScrollReveal>
            <h2 className={styles.sectionHeading}>Our Journey</h2>
          </ScrollReveal>

          <div className={styles.timelineWrap}>
            <TimelineLine />

            {TIMELINE.map((item, i) => (
              <ScrollReveal key={item.year} delay={i * 150}>
                <div className={`${styles.timelineNode} ${i % 2 === 0 ? styles.nodeLeft : styles.nodeRight}`}>
                  <div className={styles.nodeDot} />
                  <div className={styles.nodeContent}>
                    <div className={styles.nodeYear}>{item.year}</div>
                    <h3 className={styles.nodeTitle}>{item.title}</h3>
                    <p className={styles.nodeDesc}>{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={styles.values}>
        <div className="container">
          <ScrollReveal>
            <h2 className={styles.sectionHeading}>What We Stand For</h2>
          </ScrollReveal>
          <div className={styles.valuesGrid}>
            {VALUES.map((v, i) => (
              <ScrollReveal key={v.num} delay={i * 120}>
                <div className={styles.valueCard}>
                  <div className={styles.valueNum}>{v.num}</div>
                  <div className={styles.valueAccent} />
                  <h3 className={styles.valueTitle}>{v.title}</h3>
                  <p className={styles.valueDesc}>{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className={styles.ctaRow}>
              <Link href="/reservations" className="btn-primary">Reserve Your Table</Link>
              <Link href="/menu" className="btn-outline">Explore Our Menu</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
