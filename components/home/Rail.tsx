'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import styles from './Rail.module.css';

/**
 * A row of cards. Page CSS decides when it scrolls sideways (phones); while it does, a thin gold
 * line under it shows how far through the row the reader is, so it is clear there is more to swipe.
 * data-rail tells the scroll-in animation to leave the cards alone, since most start off-screen.
 */
export default function Rail({ className, children }: { className?: string; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = row.current;
    const fill = bar.current;
    if (!el || !fill) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const track = fill.parentElement as HTMLElement;
      track.hidden = max <= 1;
      if (max <= 1) return;
      const seen = el.clientWidth / el.scrollWidth;
      fill.style.width = `${seen * 100}%`;
      fill.style.transform = `translateX(${(el.scrollLeft / max) * ((1 - seen) / seen) * 100}%)`;
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      ro.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={row} className={className} data-rail="">{children}</div>
      <span className={styles.track} aria-hidden="true" hidden><span ref={bar} className={styles.fill} /></span>
    </>
  );
}
