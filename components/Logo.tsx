import Image from 'next/image';

/**
 * The site logo, used in the masthead, side menu and admin header: the gold AE monogram
 * (public/brand/logo-mark.png, trimmed from public/images/logo/logo.png).
 * It is gold on transparent, so the same file works on light and dark backgrounds.
 */
export default function Logo({ onDark: _onDark = false }: { onDark?: boolean }) {
  return (
    <Image
      src="/brand/logo-mark.png"
      alt="Amazing Emiratis"
      width={480}
      height={330}
      priority
      style={{ height: '2em', width: 'auto', display: 'block' }}
    />
  );
}
