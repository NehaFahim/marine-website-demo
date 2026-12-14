# Sharjah Marine Science Research Centre — Interactive Marine Exhibition

Bilingual (English LTR & Arabic RTL) touchscreen exhibition experience showcasing UAE marine biodiversity, research dispatches, and coral ecology. Optimized for 1920 × 1080 landscape kiosks with responsive tablet and mobile layouts.

## Project Structure

- `index.html` / `app/page.tsx` — Main exhibition homepage with three interactive portals (`Marine Biodiversity`, `Stories from Our Lab`, `Coral Story`) and secondary actions (`About the Centre`, `Survey`).
- `biodiversity.html` / `app/biodiversity/page.tsx` — Interactive underwater aquarium window featuring nine clickable marine species across three depth zones (`0–10m Sunlit Reef`, `10–25m Coral Slope`, `25m+ Sandy Seabed`), exploration progress counter, reset button, and educational species modal with Previous/Next navigation.
- `css/styles.css` — Standalone CSS3 styling, deep-ocean color tokens, RTL typography rules, ambient caustic/bubble/fish animations, and responsive breakpoints.
- `js/species-data.js` & `lib/species-data.ts` — Editable data modules storing bilingual translations, configurable placeholder external URLs, and all nine species profiles.
- `js/main.js` — Vanilla JavaScript controller for language switching, RTL mirroring, modal navigation, keyboard shortcuts, and session exploration tracking.
- `assets/images/` & `public/assets/images/` — Local underwater backdrops and marine species assets.

## Demonstration & Placeholder Notice

All institutional logo boxes (`LOGO` / `UAE`), official website links (`https://example.org/smsrc/...`), and scientific copy in this build are **replaceable demonstration placeholders** prepared for interactive kiosk review.

To point external portals to live microsites in the static HTML bundle, edit `SMSRC_CONFIG` in `js/species-data.js` (`openExternalUrls: true` and update `externalLinks`).

## Deployment

- **Next.js App Router (Vercel / Node.js)**: `npm install && npm run build && npm run start`
- **Static Site (Vercel / Netlify)**: Serve the root directory containing `index.html`, `biodiversity.html`, `css/`, `js/`, and `assets/` directly.
