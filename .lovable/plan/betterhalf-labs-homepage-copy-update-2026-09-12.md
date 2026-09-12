# BetterHalf Labs — Homepage Copy Update

## What we're changing

Two small text edits on the homepage (`src/routes/index.tsx`), nothing else:

1. **Remove the location line** — delete the entire "Scarborough, Ontario · Canadian-owned IP" paragraph (the uppercase kicker above the headline).
2. **Remove " Canadian AI" from the headline** — the H1 becomes "A Canadian product studio building tools for creators".

## Details

- The `<p>` element with `text-xs font-medium tracking-[0.25em]` ("Scarborough, Ontario · Canadian-owned IP") is deleted; the headline moves up in its place (keep the existing margin so spacing still looks right).
- The headline span `text-gradient` and everything below (intro paragraph, buttons, product cards, socials, footer) stays untouched.
- No changes to other pages, theme, logo, or SEO metadata.

## Verification

- Playwright screenshot of the homepage confirming the location line is gone and the headline reads "A Canadian product studio building tools for creators", with no layout issues.