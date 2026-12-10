'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { NavLink } from '@/lib/content/site';
import styles from './SiteFooter.module.css';

/**
 * One footer column. On wide screens it is a plain titled list; on phones the title becomes a
 * button that opens and closes the list, so the footer is three short rows instead of a long scroll.
 */
export default function FooterColumn({ title, links }: { title: string; links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  // Only a real toggle on phones; on wider screens the title is a label and is skipped by keyboard.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  const id = `footer-${title.toLowerCase().replace(/\W+/g, '-')}`;
  return (
    <div className={styles.col} data-open={open}>
      <button
        type="button"
        className={styles.colTitle}
        tabIndex={narrow ? undefined : -1}
        aria-expanded={narrow ? open : undefined}
        aria-controls={narrow ? id : undefined}
        onClick={() => narrow && setOpen((o) => !o)}
      >
        {title}
        <svg className={styles.chev} width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <div id={id} className={styles.colLinks}>
        <div className={styles.colInner}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={styles.link} lang={l.href === '/ar' ? 'ar' : undefined}>{l.label}</Link>
          ))}
        </div>
      </div>
    </div>
  );
}
