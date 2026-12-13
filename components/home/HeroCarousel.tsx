'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import type { Photo } from '@/lib/content/photos';
import styles from './HeroCarousel.module.css';

export type HeroSlide = {
  href: string;
  /** Optional label above the headline, shown as a small gold tag (e.g. "Featured story"). */
  eyebrow?: string;
  title: string;
  /** Optional second line under the headline. */
  subhead?: string;
  dek?: string;
  byline?: string;
  photo?: Photo;
  /** Optional object-position for the photo, e.g. '72% 30%', to keep the subject in frame on narrow screens. */
  focus?: string;
  /** Calls to action, e.g. "Read the story", "Watch the video". `primary` is the solid gold button. */
  links?: { label: string; href: string; kind?: 'primary' | 'video' }[];
};

const INTERVAL_MS = 7000;

/**
 * Homepage Master Stories: profiles, stories and news crossfade one after another every few seconds, also under the
 * mouse. Swipe or use the arrow keys to move between them. It holds still while someone is
 * tabbing through it, and does not autoplay for people who prefer reduced motion.
 */
export default function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  // The slide we are leaving stays fully visible underneath while the new one fades in on top.
  const [prev, setPrev] = useState<number | null>(null);
  const shown = useRef(0);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const swipeX = useRef<number | null>(null);
  // Phones show the hero as "stories" (CSS): progress bars on top, tap left/right, press and hold to pause.
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const count = slides.length;
  const go = (i: number) => setActive(((i % count) + count) % count);

  useEffect(() => {
    if (shown.current === active) return;
    setPrev(shown.current);
    shown.current = active;
  }, [active]);
  const running = !focused && !reduced && !held && count > 1;

  // Time left on the current slide, so pausing (hold on phones, keyboard focus) resumes where it stopped,
  // in step with the story progress bar.
  const remaining = useRef(INTERVAL_MS);
  useEffect(() => { remaining.current = INTERVAL_MS; }, [active]);
  useEffect(() => {
    if (!running) return;
    const started = Date.now();
    const t = window.setTimeout(() => setActive((a) => (a + 1) % count), remaining.current);
    return () => {
      clearTimeout(t);
      remaining.current = Math.max(0, remaining.current - (Date.now() - started));
    };
  }, [active, running, count]);
  const s = slides[active];
  if (!s) return null;

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
  };
  const onPointerDown = (e: PointerEvent) => { if (e.pointerType !== 'mouse') swipeX.current = e.clientX; };
  const onPointerUp = (e: PointerEvent) => {
    if (swipeX.current === null) return;
    const dx = e.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
  };

  return (
    <section
      className={styles.hero}
      aria-roledescription="carousel"
      aria-label="Master stories"
      data-no-rv
      onKeyDown={onKey}
      // Hold still only for keyboard focus, so a click on the headline link doesn't freeze it.
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false); }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      {slides.map((slide, i) => (
        <div key={slide.href} className={styles.media} data-state={i === active ? 'active' : i === prev ? 'prev' : undefined} aria-hidden="true">
          {slide.photo
            ? <Image src={slide.photo.src} alt="" fill priority={i === 0} sizes="100vw" className={styles.img} style={slide.focus ? { objectPosition: slide.focus } : undefined} placeholder={slide.photo.blur ? 'blur' : 'empty'} blurDataURL={slide.photo.blur} />
            : <span className={styles.stripes} />}
        </div>
      ))}
      <span className={styles.shade} aria-hidden="true" />

      {count > 1 && (
        <>
          {/* Phones only (CSS): story progress bars, one per slide; the active one fills over the slide's time. */}
          <div className={styles.bars} aria-hidden="true">
            {slides.map((slide, i) => (
              <span key={slide.href} className={styles.bar} data-state={i < active ? 'done' : i === active ? 'active' : undefined}>
                {i === active && (
                  <span
                    key={active}
                    className={styles.barFill}
                    style={{ animationDuration: `${INTERVAL_MS}ms`, animationPlayState: running ? 'running' : 'paused' }}
                  />
                )}
              </span>
            ))}
          </div>
          {/* Phones only (CSS): tap the left third for the previous story, the rest for the next; hold to pause. */}
          {(['prev', 'next'] as const).map((side) => (
            <button
              key={side}
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              className={side === 'prev' ? styles.tapPrev : styles.tapNext}
              onClick={() => go(active + (side === 'prev' ? -1 : 1))}
              onPointerDown={() => setHeld(true)}
              onPointerUp={() => setHeld(false)}
              onPointerCancel={() => setHeld(false)}
              onPointerLeave={() => setHeld(false)}
            />
          ))}
        </>
      )}

      {/* Re-keyed per slide so the eyebrow, headline words and dek replay their entrance. */}
      <div
        key={active}
        className={styles.inner}
        role="group"
        aria-roledescription="slide"
        aria-label={`${active + 1} of ${count}`}
        aria-live={running ? 'off' : 'polite'}
      >
        {s.eyebrow && <span className={styles.eyebrow}>{s.eyebrow}</span>}
        <h1 className={styles.title}>
          <Link href={s.href} aria-label={s.title}>
            {s.title.split(' ').map((w, i) => (
              <span key={i} aria-hidden="true">
                {i > 0 && ' '}
                <span className={styles.word}><span style={{ '--i': i, '--base': active === 0 ? '300ms' : '120ms' } as CSSProperties}>{w}</span></span>
              </span>
            ))}
          </Link>
        </h1>
        {s.subhead && <p className={styles.subhead}>{s.subhead}</p>}
        <div className={styles.foot}>
          {s.dek && <p className={styles.dek}>{s.dek}</p>}
          {s.byline && <span className={styles.byline}>{s.byline}</span>}
        </div>
        {s.links && s.links.length > 0 && (
          <div className={styles.links}>
            {s.links.map((l) => (
              <Link key={l.href} href={l.href} className={styles.cta} data-kind={l.kind}>
                {l.kind === 'video' && (
                  <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor" /></svg>
                )}
                {l.label}
                {l.kind === 'primary' && (
                  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>

      {count > 1 && (
        // An editorial index of the stories: number, short title and a thin gold line that fills
        // over the slide's time. Phones hide it (CSS) and use the story bars instead.
        <div className={styles.scroller}>
          <span className={styles.counter} aria-hidden="true">
            <span className={styles.counterNow}>{String(active + 1).padStart(2, '0')}</span>
            <span className={styles.counterAll}>/ {String(count).padStart(2, '0')}</span>
          </span>
          <div className={styles.index} role="group" aria-label="Choose a story">
            {slides.map((slide, i) => (
              <button
                key={slide.href}
                type="button"
                className={styles.idx}
                aria-current={i === active ? 'true' : undefined}
                aria-label={`Story ${i + 1} of ${count}: ${slide.title}`}
                onClick={() => go(i)}
              >
                <span className={styles.idxNum} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.idxTitle} aria-hidden="true">{slide.title}</span>
                <span className={styles.idxLine} aria-hidden="true">
                  {i === active && (
                    <span key={active} className={styles.idxFill} style={{ animationDuration: `${INTERVAL_MS}ms`, animationPlayState: running ? 'running' : 'paused' }} />
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
