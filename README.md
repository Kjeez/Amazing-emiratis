# Amazing Emiratis — website

Next.js 16 (App Router) build of the Amazing Emiratis design pages in the parent folder.

## Run it

```bash
npm install
cp .env.example .env.local   # then set ADMIN_PASSWORD and ADMIN_SECRET
npm run dev                  # http://localhost:3000
```

Production: `npm run build && npm start`. Requires Node 22.13 or newer (uses the built-in `node:sqlite`).

## Where things live

| Path | What |
|---|---|
| `lib/content/*.ts` | All site content (stories, people, emirates, events, awards, newsletters, legal). Edit here to change copy. |
| `lib/content/story-bodies.ts` | Full text of stories that have a body. Stories without one show an "in preparation" note. |
| `app/(site)/…` | Public pages. The shared side menu, masthead and footer are in `app/(site)/layout.tsx`. |
| `app/ar` | Arabic homepage (right-to-left). |
| `app/actions.ts` | Server actions behind every form, with server-side validation. |
| `lib/db.ts` | SQLite database (`data/amazing-emiratis.db`) and uploaded portraits (`data/uploads/`). |
| `app/admin` | Password-protected desk listing nominations, applications, RSVPs and subscribers, with CSV export. |

## Forms

| Form | Page | Stored in |
|---|---|---|
| Newsletter (footer, category pages, /newsletter) | many | `subscribers` |
| Join the Archive (homepage, /join, with optional portrait) | `/join` | `applications` |
| Awards nomination (5 steps, max 3 per nominator) | `/nominate` | `nominations` |
| Event RSVP (live places left) | `/events/[slug]` | `rsvps` |

No emails are sent yet. Confirmation emails can be added in `app/actions.ts` once an email provider is chosen.

## Hosting notes

The database is a file, so host on a server with a persistent disk (a VPS, Railway, Render, Fly.io with a volume, etc.) and point `DATA_DIR` at that disk. Serverless hosts with read-only file systems (e.g. Vercel) would need the storage swapped for a hosted database.

## Photography

129 photographs illustrate stories, emirates, places, events and people's cards: 128 from Unsplash (free Unsplash License) and one from Wikimedia Commons. They live in `public/images/<slot>.jpg`, are listed with alt text and credit in `lib/content/photos.json`, and are credited on `/credits`. An entry is `[unsplashId, alt, username]`, or `[imageUrl, alt, credit, sourcePageUrl]` for a photo from elsewhere. To swap one, change its entry in `photos.json`, delete the old file and run `node scripts/fetch-photos.mjs`. After adding or swapping any image in `public/images`, run `npm run photos:blur` to refresh the tiny blurred previews (`lib/content/photo-blur.json`) shown while photos load.

Story photos show places and subjects, and their captions describe what the photo actually shows (never presenting a stock image as someone in the story).

People's cards (`<Portrait>`) show a portrait keyed by name as `portrait/<name-slug>` (e.g. `portrait/dr-noura-al-ketbi`). Sheikh Hamdan, the one real public figure, has a real, licensed photo (Government Open Data License – India, via Wikimedia Commons). The sample profiles use stock portraits as stand-ins, which the credits page says. Never put a stock face on a real person: use a licensed photo of them, or leave the entry out and the card falls back to the initials design. To use a commissioned portrait, replace the entry, or pass it as `photo` to `<Portrait>`.

## Common edits

| To change | Edit |
|---|---|
| The logo | Put the file in `public/brand/` and fill in `LOGO` in `components/Logo.tsx` |
| Category bar (top menu) | `NAV` in `lib/content/site.ts` |
| Social media links | `SOCIALS` in `lib/content/site.ts` (replace the placeholder URLs) |
| Master Stories (homepage slider) | `lib/content/master.ts` — order, plus optional `headline`, `subheadline`, `summary` per slide |
| Collections (She Builds UAE, Young Turks, People Beyond Borders) | `COLLECTIONS` in `lib/content/people.ts` (names, slugs, who is in each) |
| The Leader’s Pen articles | `lib/content/stories.ts`: category `leaders-pen`, with `writer` set to the author’s profile slug |
| Hide a section (e.g. Health) | `HIDDEN_CATEGORIES` in `lib/content/categories.ts` |
| Check for broken links | `npm run preview`, then `node scripts/check-links.mjs` |
