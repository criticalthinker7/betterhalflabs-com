# BetterHalf Labs — About Page

A new page at `/about`, linked in the header right after Home (and in the footer), with three sections.

## 1. About BetterHalf Labs

Expanded version of the studio positioning already on the homepage: a Canadian product studio making tools for creators, nonprofits, entrepreneurs, and communities — built around discovering and navigating Canadian opportunities, with a "Make in Canada" throughline. Same midnight-indigo look, no invented facts or statistics.

## 2. About Gursimran Datla

Photo plus a short biography:

- Uses the headshot from your Drive ("Copy of Gursimran_Datla_Headshot.jpg"), pulled in and hosted with the site.
- I draft the bio from your site and public material — founder of BetterHalf Labs, producer at BetterHalf Films with 10+ years in production, GPA-verified grant consulting, immigrant founder building in Canada. You review and edit the wording after you see it.

## 3. Success — 2026 nominations

A line stating BetterHalf Labs Ltd. received four nominations at the 2026 Startup Growth Business Awards, organized by Startup Growth Magazine, followed by four cards:

- Emerging Startup Award
- Immigrant Founder Award
- Excellence in Tech & AI Award
- Community Impact Award

Below the cards, a short personal note adapted from your words about starting with a simple goal to make in Canada, the learning involved as an immigrant creator-founder, and thanks to mentors, advisors, and early believers.

## Navigation and polish

- Header (desktop and mobile) and footer get an About link; Home stays first.
- Page gets its own tab title, description, and social-preview text.
- Layout matches the existing card styling and is checked on desktop and phone widths.

## Technical notes

- New route `src/routes/about.tsx`; `NAV` in `src/routes/__root.tsx` gains `{ label: "About", to: "/about" }` after Home, plus a footer link.
- Headshot fetched through the Google Drive connection, uploaded via `lovable-assets`, referenced as a `.asset.json` pointer like the existing logo.
- Reuses existing semantic tokens and card patterns; no backend, database, or stored data needed.
- Verified with Playwright at desktop and mobile widths, checking navigation, image load, and console errors.

&nbsp;