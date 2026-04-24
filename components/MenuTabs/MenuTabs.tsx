'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './MenuTabs.module.css';

const TABS = ['Breakfast', 'Starters', 'Mains', 'Burgers', 'Pizza', 'Pasta', 'Seafood', 'Desserts', 'Drinks'];

interface Props {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function MenuTabs({ activeTab, onTabChange }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const activeIndex = TABS.indexOf(activeTab);
    const btn = tabRefs.current[activeIndex];
    const track = trackRef.current;
    if (!btn || !track) return;

    const trackRect = track.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();

    setIndicator({
      left: btnRect.left - trackRect.left + track.scrollLeft,
      width: btnRect.width,
    });
  }, [activeTab]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.scrollTrack} ref={trackRef}>
        {TABS.map((tab, i) => (
          <button
            key={tab}
            ref={el => { tabRefs.current[i] = el; }}
            className={`${styles.tab} ${activeTab === tab ? styles.active : ''}`}
            onClick={() => onTabChange(tab)}
          >
            {tab}
          </button>
        ))}
        <div
          className={styles.indicator}
          style={{ left: `${indicator.left}px`, width: `${indicator.width}px` }}
        />
      </div>
    </div>
  );
}
