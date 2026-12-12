import Image from 'next/image';

/**
 * The site logo, used in the masthead, side menu and admin header: the brush-script
 * "Amazing Emiratis" wordmark in gold (public/brand/wordmark.png, rendered from
 * public/images/logo/Amazing_Emiratis_logo_7_no_tagline.pdf). It is gold on transparent,
 * so the same file works on light and dark backgrounds. The AE monogram stays as the favicon.
 */
export default function Logo({ onDark: _onDark = false }: { onDark?: boolean }) {
  return (
    <Image
      src="/brand/wordmark.png"
      alt="Amazing Emiratis"
      width={1200}
      height={589}
      sizes="160px"
      priority
      style={{ height: '2.3em', width: 'auto', display: 'block' }}
    />
  );
}
