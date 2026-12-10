import blurs from './photo-blur.json';
import data from './photos.json';

/** A licensed photograph stored in public/images (see scripts/fetch-photos.mjs). */
export type Photo = {
  src: string;
  alt: string;
  /** Photographer's Unsplash username. */
  credit: string;
  creditHref: string;
  /** Tiny blurred preview shown while the photo loads (scripts/make-blur.mjs). */
  blur?: string;
};

const BLURS = blurs as Record<string, string>;
/** The blurred preview for an image in public/images, e.g. "/images/hero/x.jpg". */
export const blurFor = (src: string): string | undefined => BLURS[src];

/**
 * [Unsplash photo id, alt, Unsplash username], or for a photo from elsewhere (e.g. Wikimedia Commons):
 * [image URL, alt, credit line, link to the source page with its licence].
 */
type Entry = [idOrUrl: string, alt: string, credit: string, creditHref?: string];
const PHOTOS = data as unknown as Record<string, Entry>;

/** Look up a photo by its slot, e.g. "story/digital-dirhams" or "emirate/dubai". */
export function photo(slot: string): Photo | undefined {
  const e = PHOTOS[slot];
  if (!e) return undefined;
  const src = `/images/${slot}.jpg`;
  return { src, alt: e[1], credit: e[2], creditHref: e[3] ?? `https://unsplash.com/@${e[2]}`, blur: BLURS[src] };
}

export const storyPhoto = (slug: string) => photo(`story/${slug}`);
export const emiratePhoto = (slug: string) => photo(`emirate/${slug}`);
export const placePhoto = (emirate: string, index: number) => photo(`place/${emirate}/${index}`);
export const eventPhoto = (slug: string) => photo(`event/${slug}`);
export const recapPhoto = (index: number) => photo(`recap/${index}`);

/**
 * Portrait photo for a person's card, keyed by their name ("Dr. Noura Al Ketbi" → portrait/dr-noura-al-ketbi).
 * Real public figures use a real, licensed photo of them; sample profiles use stock portraits.
 */
export const personPhoto = (name: string) =>
  photo(`portrait/${name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`);

/** Every photo with its slot, for the credits page. */
export function allPhotos(): (Photo & { slot: string })[] {
  return Object.keys(PHOTOS).map((slot) => ({ slot, ...photo(slot)! }));
}
