# Aster & Ivory Travel Company

Plain static [Astro](https://astro.build/) site for **Aster & Ivory Travel Company**. Content lives in this repository and is meant to be edited directly. There is no CMS, database, or server adapter.

This project is set up for a later **Cloudflare Pages** or **Cloudflare Workers** static-assets connection. `wrangler.jsonc` tells Workers Builds to publish the plain `dist/` output. Do not treat a local build as a live deploy.

Official domain: [https://asterandivorytravel.com](https://asterandivorytravel.com)  
Contact: [jess@asterandivorytravel.com](mailto:jess@asterandivorytravel.com) · (937) 272-5173

## Local development

Use Node.js 22.12 or newer (Astro 7 currently expects Node `>=22.23.4`). Then:

```bash
npm install
npm run dev
```

The dev server prints a local URL, usually `http://localhost:4321`.

Other useful commands:

```bash
npm run build    # static output in dist/
npm run preview  # serve the production build locally
npm run check    # Astro + TypeScript diagnostics
```

## Project structure

```text
public/                 Static files copied as-is (favicons, robots.txt, logo images)
public/images/          Original logo plus web-optimized PNG/WebP and Open Graph image
src/components/         Header, footer, logo, inquiry form, photo frames, signup band
src/data/site.ts        Brand details, contact, upcoming links, copy, photo slots, colors
src/layouts/Layout.astro Shared HTML shell, SEO, Open Graph
src/pages/              File-based routes
src/styles/global.css   Site-wide styling
astro.config.mjs        Static output, site URL, sitemap
wrangler.jsonc          Workers static-assets deploy of `dist/` (no SSR adapter)
```

Routes:

- `/` Home
- `/specialties/` Honeymoons, milestones, reconnecting trips, small groups, and Sandals
- `/about/` Jessica and Aster & Ivory Travel Company
- `/inquire/` Discovery call and trip inquiry
- `/thank-you/` Form confirmation page (`noindex`)
- `/palette/` Internal color and Caribbean, ivory, and stone-pairing comparison (`noindex`, not in the main nav)

## Brand color palette

Use these exact values on the website, itineraries, business cards, and Canva or Tern templates. The same list lives in `src/data/site.ts` as `brandColors`. Preview the Caribbean, ivory, and stone pairings at `/palette/` (not linked in the main nav).

This test branch uses the Light Blue Caribbean theme. Ivory and stone tokens remain documented for comparison.

| Name | Hex | RGB | CMYK | Use |
| --- | --- | --- | --- | --- |
| Slate Ocean | `#2C4251` | `44, 66, 81` | `46, 19, 0, 68` | Previous heading and footer token |
| Slate Navy | `#3A506B` | `58, 80, 107` | `46, 25, 0, 58` | Hero background, headings, primary buttons |
| Harbor Slate | `#566B82` | `86, 107, 130` | `34, 18, 0, 49` | Planning fees section and fee cards |
| Deep Slate | `#2C3D54` | `44, 61, 84` | `48, 27, 0, 67` | Footer background |
| Burnished Gold | `#9A7B48` | `154, 123, 72` | `0, 20, 53, 40` | Borders, hairlines, icons, decorative accents |
| Logo Ivory | `#F7F2EA` | `247, 242, 234` | `0, 2, 5, 3` | Logo seal surface and ivory comparison canvas |
| Logo Gold | `#B3892B` | `179, 137, 43` | `0, 23, 76, 30` | Compass gold from the logo |
| Logo Ink Slate | `#1E2B34` | `30, 43, 52` | `42, 17, 0, 80` | Body text |
| Caribbean Sea Mist | `#EAF3F7` | `234, 243, 247` | `5, 2, 0, 3` | Main page background |
| Lagoon Mist | `#DCEBF2` | `220, 235, 242` | `9, 3, 0, 5` | Alternating section bands |
| Coastal Sky White | `#F4F9FC` | `244, 249, 252` | `3, 1, 0, 1` | Header and text on dark surfaces |
| Coastal Cream | `#F9FCFD` | `249, 252, 253` | `2, 0, 0, 1` | Cards, tiles, and elevated surfaces |
| Sea Glass Header | `#C8DDE7` | `200, 221, 231` | `13, 4, 0, 9` | Header hairline |
| Sea Glass | `#C9DEE8` | `201, 222, 232` | `13, 4, 0, 9` | Card borders and cool hairlines |
| Ivory Linen | `#F0E8DC` | `240, 232, 220` | `0, 3, 8, 6` | Ivory comparison bands |
| Card Cream | `#FCF9F4` | `252, 249, 244` | `0, 1, 3, 1` | Ivory comparison cards |
| Ivory Sand | `#E5DCCE` | `229, 220, 206` | `0, 4, 10, 10` | Ivory comparison borders |
| Pale Limestone | `#E7E1DB` | `231, 225, 219` | `0, 3, 5, 9` | Stone comparison option |
| Warm Driftwood | `#DFD8D1` | `223, 216, 209` | `0, 3, 6, 13` | Stone comparison option |
| Soft Taupe Stone | `#D9D1C9` | `217, 209, 201` | `0, 4, 7, 15` | Stone comparison option |
| Oatmeal Stone | `#EAE4DE` | `234, 228, 222` | `0, 3, 5, 8` | Stone comparison option |

Small eyebrow and label text uses `#73592E` or Slate Ocean so contrast stays at WCAG AA. Burnished Gold stays on rules, borders, icons, and dark-background accents.

Current pairing on this test branch: Caribbean Sea Mist page background, Coastal Cream cards, Lagoon Mist bands, Sea Glass borders, Slate Navy hero/headings/buttons, Harbor Slate fees, and Deep Slate footer. Ivory and stone options remain on `/palette/` for comparison.

Typography: **Cinzel** for headings, **Source Sans 3** for body text.

## Upcoming links and photos

Edit `src/data/site.ts`. Each upcoming item is a one-line change:

| Key | Current fallback |
| --- | --- |
| `links.discoveryCallUrl` | `/inquire/#discovery-call` until the Google Calendar / Google Meet booking link is ready |
| `links.ternInquiryUrl` | Empty. `/inquire/` shows the built-in inquiry and contact option |
| `links.newsletterActionUrl` | Empty. The signup band asks visitors to email instead of posting a broken form |
| `links.facebookUrl` | Empty. The Facebook link is omitted until the page exists |
| `photos.*.src` | Empty. Architectural frames stay in place until Tern resort photos and Jessica’s portrait are added |

To add a photo, put the file in `public/images/` and set the matching `src`, for example `'/images/jessica.jpg'`.

FAQ answers are not published yet. Keep `faqs` empty until real questions are written. The `FaqSection` component is ready to render once that list has items.

## Brand assets

The official circular emblem is stored at `public/images/aster-and-ivory-logo.png`. Header, hero, and footer use the smaller WebP/PNG versions so pages do not load the 1.6 MB original on every view.

- Favicon: `public/favicon-32.png`
- Apple touch icon: `public/apple-touch-icon.png`
- Open Graph image: `public/images/og-image.jpg`

## Environment variables

Copy the example file and edit as needed:

```bash
cp .env.example .env
```

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Canonical origin for sitemap, canonical links, and Open Graph URLs. Falls back to `https://asterandivorytravel.com`. |
| `PUBLIC_FORMSPREE_ENDPOINT` | Formspree form URL, for example `https://formspree.io/f/xxxxxxxx`. Used by the built-in inquiry form while the Tern form link is empty. |
| `PUBLIC_TURNSTILE_SITE_KEY` | Public Cloudflare Turnstile site key. The widget and script render only when this is set. |

`PUBLIC_` values are included in the static build and are visible in the browser. Keep Formspree and Turnstile **secret** keys out of this repository.

If `SITE_URL` changes, also update the sitemap URL in `public/robots.txt`.

## Formspree and Cloudflare Turnstile

The built-in inquiry form is the fallback until `links.ternInquiryUrl` is set.

1. Create a form at [Formspree](https://formspree.io/) and copy the form endpoint.
2. Set `PUBLIC_FORMSPREE_ENDPOINT` locally in `.env` and later in Cloudflare Pages environment variables.
3. Optional: create a Turnstile widget in the Cloudflare dashboard, add `localhost` and the eventual domain, and set `PUBLIC_TURNSTILE_SITE_KEY`.
4. In the Formspree form settings, enable CAPTCHA, choose Cloudflare Turnstile, and paste the Turnstile **secret** key there.

Until `PUBLIC_FORMSPREE_ENDPOINT` is set, the inquire page shows email and phone and does not submit anywhere. A hidden `_gotcha` honeypot field is included for basic spam protection. Visitors can also email `jess@asterandivorytravel.com` or call `(937) 272-5173`.

Successful Formspree submissions redirect to `/thank-you/`.

## Connect to Cloudflare Pages

When you are ready to host the site (this starter does not deploy itself):

1. Push this repository to the Git provider Cloudflare Pages will use.
2. In Cloudflare Pages, create a project from that repository.
3. Set:
   - **Framework preset:** Astro (or None)
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Root directory:** `/` (unless the project lives in a subdirectory)
4. Set **Node.js version** to `22` (environment variable `NODE_VERSION=22` if the dashboard does not already offer it).
5. Add `SITE_URL`, `PUBLIC_FORMSPREE_ENDPOINT`, and `PUBLIC_TURNSTILE_SITE_KEY` as environment variables for Production (and Preview, if you want forms to work there too).
6. Save and deploy from the Cloudflare Pages dashboard.

Cloudflare Pages serves the static `dist/` folder. No Astro SSR adapter is required.

## Connect to Cloudflare Workers

Workers Builds can deploy the same static `dist/` output using `wrangler.jsonc` at the repository root. That file names the Worker `aster-and-ivory`, points `assets.directory` at `./dist`, and serves `404.html` for unmatched routes. An empty `previews` block is included so pull-request preview builds can run `npx wrangler preview`. There is no Worker script and no `@astrojs/cloudflare` adapter.

When you are ready to host the site this way (this starter does not deploy itself):

1. In Cloudflare Workers Builds, connect this repository.
2. Set the Worker name to `aster-and-ivory` so it matches `wrangler.jsonc`.
3. Set **Build command** to `npm run build` and keep the default **Deploy command** (`npx wrangler deploy`).
4. Set **Node.js version** to `22` if needed, and add the same `SITE_URL`, `PUBLIC_FORMSPREE_ENDPOINT`, and `PUBLIC_TURNSTILE_SITE_KEY` environment variables used for Pages.

Workers static assets serve the built files from `dist/`. No CLI flags or SSR adapter are required.

## Editing content

- Page copy: `src/pages/`
- Brand name, contact, upcoming links, specialties, process steps, photo slots, and colors: `src/data/site.ts`
- Colors, type, and layout: `src/styles/global.css`
- Site-wide title pattern and metadata: `src/layouts/Layout.astro`

After content edits, run `npm run build` to confirm the static output still succeeds.

## Seller of Travel

The footer lists these registrations:

`CA: 2130335-70 | WA: 604118560 | FL: ST41147 | HI: TAR-7575-0`
