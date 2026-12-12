import Image from 'next/image';
import Link from 'next/link';
import { FOOTER_COLUMNS } from '@/lib/content/site';
import FooterColumn from './FooterColumn';
import FooterSubscribe from './FooterSubscribe';
import styles from './SiteFooter.module.css';

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.cols}>
          <div className={styles.lead}>
            <span className={styles.tagline}>Stories worth keeping, once a month.</span>
            <FooterSubscribe />
            <Link href="/newsletter" className={styles.more}>Choose your newsletters →</Link>
          </div>
          {FOOTER_COLUMNS.map((col) => <FooterColumn key={col.title} title={col.title} links={col.links} />)}
        </div>
        {/* The gold brush-script wordmark (public/brand/wordmark.png), same as the masthead logo. */}
        <Image
          src="/brand/wordmark.png"
          alt="Amazing Emiratis"
          width={1200}
          height={589}
          sizes="(max-width: 640px) 64vw, 420px"
          className={styles.wordmark}
        />
        <div className={styles.bottom}>
          <span>© 2026 Amazing Emiratis</span>
          <span>Abu Dhabi · Dubai · Sharjah · Ajman · Umm Al Quwain · Ras Al Khaimah · Fujairah</span>
        </div>
      </div>
    </footer>
  );
}
