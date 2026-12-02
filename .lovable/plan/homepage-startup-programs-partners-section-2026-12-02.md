# Homepage: Startup Programs & Partners section

## What you'll see

A new section on the homepage, directly below "Incubators & ecosystem — Backed by Canada's innovation community" and above the footer.

- Small label:  **Startup Partners**
- Heading: **Supported by global technology leaders**
- Short intro: "BetterHalf Labs is supported by startup programs from leading technology companies, giving us access to cloud infrastructure, AI resources and secure identity tools as we build."
- Three cards in columns, in this order:
  1. **Google for Startups Cloud Program** — "A member of the Google for Startups Cloud Program, building our products on Google Cloud infrastructure."
  2. **NVIDIA Inception** — "BetterHalf Labs is a member of the NVIDIA Inception program, which supports startups advancing AI and accelerated computing."
  3. **Auth0 for Startups** — "Part of Auth0 for Startups, helping us build secure, reliable sign-in experiences into our products."
- Columns: 3 across on desktop, 2 on tablets, 1 on phones. The list is built so new partners can be added later as extra cards that flow into the next row automatically.
- Cards match the Cinematic Mahogany look of the incubator cards (same size, border, spacing, labels). No outbound links, consistent with the incubator cards.
- A small NVIDIA legal line under the cards, as NVIDIA requires.

## Logos

- **Google for Startups Cloud Program**: your uploaded image, trimmed so the logo fills the card frame instead of the large empty margins. Colors left as-is.
- **NVIDIA Inception**: NVIDIA's official member badge (the light-background version), shown unaltered — no recoloring, stretching or text changes, per NVIDIA's rules. It sits on a clean light panel so it reads clearly on the dark site, with the required clear space around it and well above the 30px minimum size.
- **Auth0 for Startups**: the official Auth0 logo from Auth0's startup page, on the same light panel.
- All three logo panels use the same light backing so the row looks consistent.

## NVIDIA guideline compliance

- Always written as "NVIDIA Inception" or "NVIDIA Inception program" (lowercase "p" in sentences, capital "P" only in a title). Never "Nvidia", "Inception" alone, or all caps.
- Legal line shown in small text below the section: "© 2026 NVIDIA, the NVIDIA logo, and NVIDIA Inception are trademarks and/or registered trademarks of NVIDIA Corporation in the U.S. and other countries."
- Badge is never larger than the BetterHalf Labs logo on the page.
- The page's search description will also mention the NVIDIA Inception program correctly.

## Preview and publishing

1. Build the section and check it on desktop and phone sizes, then show you screenshots of the preview.
2. Only after you approve: run the security check and publish so it appears on [www.betterhalflabs.com](http://www.betterhalflabs.com), then confirm the logos load on the live domain.

## Technical details

- Edit `src/routes/index.tsx`: add a `PARTNERS` array (name, tag, description, logo url, alt) and a new `<section id="partners">` after `#incubators`, using a `grid sm:grid-cols-2 lg:grid-cols-3` layout and existing semantic tokens.
- Logos uploaded via `lovable-assets` to `src/assets/google-for-startups-cloud.png.asset.json`, `nvidia-inception-badge.png.asset.json`, `auth0-logo.svg.asset.json` (or .png). Google image cropped with PIL from the upload; NVIDIA badge from NVIDIA's design site (2084×835 official artwork), only transparent padding trimmed, no pixel recoloring.
- Update the index route's meta description/og:description to mention the programs; no other pages change.