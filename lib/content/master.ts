/**
 * Master Stories: what leads the homepage's moving hero, in order.
 * When someone is profiled, put their profile first so the profile, their story and
 * any video sit on top of the site. Mix in stories and news (press releases) freely.
 *
 * Every slide can override its text:
 *   headline    – replaces the main headline (defaults to the story / release title)
 *   subheadline – an optional second line under the headline, in gold (custom text)
 *   summary     – replaces the short description (defaults to the story dek / release summary)
 *
 * A story slide can also take its own hero image instead of the story's photo:
 *   hero        – { src: '/images/hero/<file>.jpg', focus?: 'x% y%' } — focus keeps the subject in
 *                 frame when phones crop the image (CSS object-position, default '50% 30%').
 */
type SlideText = { headline?: string; subheadline?: string; summary?: string };
export type HeroImage = { src: string; focus?: string };

export type MasterItem = SlideText & (
  | { kind: 'profile'; person: string; story?: string; media?: string }
  | { kind: 'story'; story: string; hero?: HeroImage }
  | { kind: 'news'; press: string; photo?: string }
);

export const MASTER_STORIES: MasterItem[] = [
  {
    kind: 'profile',
    person: 'hamdan-bin-mohammed',
    story: 'hamdan-bin-mohammed-crown-prince-poet-rider',
    media: 'fazza-dubai-poetry-forum',
    headline: 'Hamdan bin Mohammed',
    subheadline: 'Crown Prince, Poet and Endurance Rider',
  },
  // Hero image is AI-generated (Gemini) mood imagery, not a photo of Reem Al Shehhi — never caption it as her.
  { kind: 'story', story: 'new-couture-of-the-desert', hero: { src: '/images/hero/new-couture-of-the-desert.jpg', focus: '72% 6%' } },
  { kind: 'news', press: 'awards-2026-jury', photo: 'event/awards-ceremony' },
  { kind: 'story', story: 'developers-rebuilding-old-neighbourhoods' },
  { kind: 'story', story: 'family-offices-funding-next-generation-of-founders' },
  { kind: 'story', story: 'mission-control-lunar-rover' },
];
