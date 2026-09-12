# BetterHalf Labs — Homepage and Calculator Updates

## What will change

### Header
- Add **Home** before CanGrants, Investment Tracker, and OneMoment on desktop and mobile navigation.
- Preserve the current logo, social links, sticky header, and active-page styling.

### Homepage
- Apply the selected **Midnight cinematic luxe** direction while keeping the existing midnight-indigo palette and brand fonts.
- Enlarge the BetterHalf Labs wordmark and add noticeably more breathing room before “A Canadian product studio building tools for creators.”
- Add a new **About Us** section before **Our Products**, using three polished cards:
  1. **BetterHalf Films** — 10+ years of production expertise, with an external link to `https://www.betterhalffilms.com`.
  2. **Grant Consultations** — Grant Professionals Association verification and experience with Canadian federal and provincial funding.
  3. **Immersive** — game development and co-production partnerships.
- Refine section dividers, card contrast, icon treatments, and restrained hover motion for a more cinematic editorial feel.
- Keep the existing product names, descriptions, links, calls to action, and overall dark theme.
- Ensure the new layout remains clear and well-spaced on phones as well as desktop.

### Investment Tracker
- Place the **Production Incentives Estimator first** and the **Compound Growth Calculator second**.
- Start every numeric field empty instead of pre-filling example values.
- Show a neutral empty result state until the user enters sufficient valid values; never convert a cleared field back to zero while typing.
- Review field labels, numeric limits, percentages, and input behavior so negative or invalid entries cannot produce misleading results.
- Verify the compound-growth calculation with known sample scenarios, including zero return, no monthly contribution, and decimal rates.
- Verify incentive-estimator arithmetic and option behavior across province, film/television, regional uplift, and first-time producer uplift selections.
- Preserve both planning/tax disclaimers and the BetterHalf Films contact link.

## Validation
- Test both calculators from blank state through completed sample inputs and clearing/re-entering values.
- Confirm navigation and external links work.
- Visually check the homepage and Investment Tracker at desktop and mobile widths, including text fit, card alignment, and section order.
- Check for browser errors after the updates.

## Technical notes
- Changes remain client-side; no account, database, or stored user data is needed.
- Existing semantic colour tokens and accessibility labels will be retained and extended rather than replaced with hardcoded styling.
