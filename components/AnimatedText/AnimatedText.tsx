'use client';

import { useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

interface Props {
  text: string;
  /** If true, animate immediately without waiting for IntersectionObserver */
  immediate?: boolean;
  className?: string;
  goldWord?: string; // word to render in gold italic
  delay?: number; // base delay in ms
}

export default function AnimatedText({
  text,
  immediate = false,
  className = '',
  goldWord = '',
  delay = 0,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const shouldAnimate = immediate || isInView;

  const words = text.split(' ');

  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => {
        const isGold = goldWord && word === goldWord;
        return (
          <span
            key={i}
            className="word-clip"
            aria-hidden="true"
          >
            <span
              className="word-inner"
              style={{
                animationDelay: `${delay + i * 80}ms`,
                animationPlayState: shouldAnimate ? 'running' : 'paused',
                fontStyle: isGold ? 'italic' : 'inherit',
                color: isGold ? 'var(--gold)' : 'inherit',
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </span>
  );
}
