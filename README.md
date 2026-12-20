# Aster & Ivory Travel Company

Plain static [Astro](https://astro.build/) starter for **Aster & Ivory Travel Company**, a boutique travel agency pilot website. Content lives in this repository and is meant to be edited directly. There is no CMS, database, or server adapter.

This project is set up for a later **Cloudflare Pages** or **Cloudflare Workers** static-assets connection. `wrangler.jsonc` tells Workers Builds to publish the plain `dist/` output. Do not treat a local build as a live deploy.

Official domain: [https://asterandivorytravel.com](https://asterandivorytravel.com)  
Contact: [jess@asterandivorytravel.com](mailto:jess@asterandivorytravel.com)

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
src/components/         Header, footer, logo, inquiry form
src/layouts/Layout.astro Shared HTML shell, SEO, Open Graph
src/pages/              File-based routes
src/site.ts             Brand details, contact email, navigation, and placeholder copy
src/styles/global.css   Site-wide styling
astro.config.mjs        Static output, site URL, sitemap
wrangler.jsonc          Workers static-assets deploy of `dist/` (no SSR adapter)
```

Routes:

- `/` Home
- `/specialties/` Trip specialties and planning process
- `/about/` Jess and Aster & Ivory Travel Company
- `/inquire/` Trip inquiry form
- `/thank-you/` Formspree confirmation page (`noindex`)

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
| `PUBLIC_FORMSPREE_ENDPOINT` | Formspree form URL, for example `https://formspree.io/f/xxxxxxxx`. |
| `PUBLIC_TURNSTILE_SITE_KEY` | Public Cloudflare Turnstile site key. The widget and script render only when this is set. |

`PUBLIC_` values are included in the static build and are visible in the browser. Keep Formspree and Turnstile **secret** keys out of this repository.

If `SITE_URL` changes, also update the sitemap URL in `public/robots.txt`.

## Formspree and Cloudflare Turnstile

1. Create a form at [Formspree](https://formspree.io/) and copy the form endpoint.
2. Set `PUBLIC_FORMSPREE_ENDPOINT` locally in `.env` and later in Cloudflare Pages environment variables.
3. Optional: create a Turnstile widget in the Cloudflare dashboard, add `localhost` and the eventual domain, and set `PUBLIC_TURNSTILE_SITE_KEY`.
4. In the Formspree form settings, enable CAPTCHA, choose Cloudflare Turnstile, and paste the Turnstile **secret** key there.

Until `PUBLIC_FORMSPREE_ENDPOINT` is set, the inquire page shows a notice and does not submit anywhere. A hidden `_gotcha` honeypot field is included for basic spam protection. Visitors can also email `jess@asterandivorytravel.com` directly.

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
- Brand name, email, specialties, process steps, and navigation: `src/site.ts`
- Colors, type, and layout: `src/styles/global.css`
- Site-wide title pattern and metadata: `src/layouts/Layout.astro`

After content edits, run `npm run build` to confirm the static output still succeeds.
