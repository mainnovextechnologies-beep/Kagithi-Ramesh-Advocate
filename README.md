# KAGITHI RAMESH (Advocate) Legal Services

Premium single-page React + Vite website for the Tirupati legal-services practice.

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```
The production output is generated in `dist/`.

## Deploy to Vercel
1. Push this project to a Git repository.
2. Import the repository into Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

## Before going live — required edits
1. Set SITE_URL to the full public HTTPS origin in the deployment environment and rebuild to generate the canonical link, social image URL and sitemap.
2. Replace the Google Maps search fallback in `src/App.jsx` with the exact Google Business Profile review URL if available. The current Show More button opens a Google Maps search for the supplied business name and address.
3. The gallery uses eight supplied photos. Replace small originals in public/images with higher resolution WebP files when available.
4. Confirm the exact office address, phone number, hours and review information before publishing.

## Features
- Responsive React + Vite single-page website.
- Sticky navigation and mobile menu.
- 14 legal-service cards with WhatsApp enquiry links.
- Three supplied review excerpts and a Show More Google Maps link.
- Floating Call and WhatsApp actions.
- Enquiry form that validates fields and opens a prefilled WhatsApp message.
- Google Maps iframe and directions link.
- Basic local SEO metadata, JSON-LD LegalService data, robots.txt and sitemap.xml.

## Notes
- The enquiry form does not submit automatically. It opens WhatsApp with a prefilled message; the visitor must press Send.
- The three reviews are excerpts as supplied, and ellipses indicate that the supplied source text was truncated.
- The Google rating and review count are displayed as business-profile information supplied for this website; they are not live-synced.
- No legal outcome, qualification, years of practice or award is claimed unless separately verified.
