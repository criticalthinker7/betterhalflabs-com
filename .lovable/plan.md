# Make the homepage partner cards smaller

## What will change
The Startup Partners cards (Google for Startups Cloud Program, NVIDIA Inception, Auth0 for Startups) get a more compact look:

- **Narrower cards:** 4 columns on large screens instead of 3, so each card takes about a quarter of the width. The 4th spot stays free for the next partner you add. Tablets show 2 columns and phones show 1, as now.
- **Shorter logo panels:** about 128px tall down to about 80px. Logos stay balanced against each other, and the NVIDIA badge keeps its clear space and stays well above NVIDIA's 30px minimum.
- **Tighter spacing:** less padding inside each card, a smaller gap between cards, and a slightly smaller partner name.
- Text, order, colours, the white logo panels and the NVIDIA trademark line stay the same.

## Checking
- Screenshots of the section on computer and phone sizes to confirm the cards look compact, logos stay legible and text isn't cut off.
- Nothing is published to www.betterhalflabs.com until you approve.

## Technical details
- `src/routes/index.tsx`, `#partners` section only: grid `sm:grid-cols-2 lg:grid-cols-4 gap-4`, card `p-5`, logo plate `h-20 px-4 py-3`, Auth0 `logoClass` `max-h-12` → `max-h-8`, name `text-xl` → `text-lg`, tag margin `mt-6` → `mt-4`.
