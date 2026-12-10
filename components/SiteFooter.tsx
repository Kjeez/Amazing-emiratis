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
        {/* Title logo: public/brand/title-logo.png, made transparent and compressed from public/images/logo/. */}
        <Image
          src="/brand/title-logo.png"
          alt="Amazing Emiratis — The people. The stories. The Emirates."
          width={1400}
          height={326}
          sizes="(max-width: 1240px) 92vw, 1140px"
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
