# Make the homepage Incubators and Partners cards smaller

## What will change
Both the **Incubators & ecosystem** cards (U of T Entrepreneurship, Vector Institute FastLane, Communitech) and the **Startup Partners** cards (Google for Startups Cloud Program, NVIDIA Inception, Auth0 for Startups) get the same compact size, so the two sections match:

- **Narrower cards:** 4 columns on large screens instead of 3, so each card takes about a quarter of the width. The 4th spot in each row stays free for the next incubator or partner you add. Tablets show 2 columns and phones show 1, as now.
- **Shorter logo areas:** about 128px tall down to about 80px in both sections. Logos stay legible and balanced, and the NVIDIA badge keeps its clear space and stays well above NVIDIA's 30px minimum.
- **Tighter spacing:** less padding inside each card, a smaller gap between cards, and a slightly smaller name.
- Text, order, colours, logo backgrounds and the NVIDIA trademark line stay the same.

## Checking
- Screenshots of both sections on computer and phone sizes to confirm the cards look compact and match, logos stay legible and no text is cut off.
- Nothing is published to www.betterhalflabs.com until you approve.

## Technical details
- `src/routes/index.tsx`, `#incubators` and `#partners` sections only.
- Both grids: `sm:grid-cols-2 lg:grid-cols-4 gap-4` (incubators currently `md:grid-cols-3 gap-6`).
- Both cards: `p-5`; logo area `h-20` (light plates `px-4 py-3`); name `text-xl` → `text-lg`; tag margin `mt-6` → `mt-4`.
- Auth0 `logoClass` `max-h-12` → `max-h-8` so it stays balanced in the shorter panel.
