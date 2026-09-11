# BetterHalf Labs — Product Studio App

## What we're building

A marketing/product site for BetterHalf Labs (Canadian AI product studio) showcasing three products — CanGrants, Investment Tracker, and OneMoment — with working calculators, external links, and socials. Dark Midnight Indigo theme using the uploaded betterhalflabs logo.

## Pages

```text
/                  Home — hero with logo, studio intro, 3 product cards, socials, contact
/products/cangrants      CanGrants page — overview + link to canadianartgrants.com
/products/investment-tracker  Investment Tracker page — compound growth/ROI calculator
                              + incentives estimator + contact link to betterhalffilms.com
/products/onemoment      OneMoment page — one-stop social media post generation (overview)
```

Shared header (logo + nav) and footer (socials: Instagram, LinkedIn, X; email contact@betterhalfilms.com) in the root layout.

## Content per page

- **Home**: "BetterHalf Labs — A Canadian AI product studio building software for creators, organizations, and communities." Three product cards linking to each product page. Footer socials.
- **CanGrants**: description from the current site (grant discovery, AI assistant, application tracker), CTA to canadianartgrants.com.
- **Investment Tracker**:
  - *Compound growth calculator*: initial amount, monthly contribution, annual return rate, years → projected balance, total contributions, growth (with a simple results breakdown).
  - *Production incentives estimator* (as on the current site): budget, local labour %, local spend %, production stream, uplifts → estimated federal + provincial recovery, with the "research summary, not tax advice" disclaimer.
  - Contact CTA → www.betterhalffilms.com.
- **OneMoment**: product overview — generate posts for all social platforms from one place (format per platform, captions, hashtags). CTA placeholder (no live link yet — will confirm with you).

## Design

- Midnight Indigo palette: deep navy background (#0a0a1a / #141432), indigo accent (#4f46e5), light foreground. Tokens defined in `src/styles.css` (oklch), dark-first.
- Uploaded betterhalflabs logo used in header + favicon (copied from the upload, white-on-black wordmark works on the dark theme).
- Modern tech typography (Space Grotesk headings / DM Sans body), loaded via `<link>` in root head.
- Clean, restrained motion (subtle fade/hover states only).

## Technical notes

- TanStack Start routes: `index.tsx`, `products.cangrants.tsx`, `products.investment-tracker.tsx`, `products.onemoment.tsx`; header/footer chrome in `__root.tsx`.
- Calculators are pure client-side React state — no backend needed.
- Each route gets its own `head()` (unique title, description, og:title/og:description, canonical). Root head updated from "Lovable App" defaults.
- Favicon replaced with the betterhalflabs logo (`public/favicon.png`).
- Logo uploaded as a CDN asset via lovable-assets.

## Assumptions to confirm during build

- Socials: instagram.com/betterhalflabs, linkedin.com/company/123094045, x.com/CdnArtGrants (taken from your current site).
- Contact email: contact@betterhalfilms.com.
- OneMoment has no live URL yet — its CTA will point to the contact link unless you provide one.
