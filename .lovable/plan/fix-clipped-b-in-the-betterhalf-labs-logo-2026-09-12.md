# Fix Clipped "b" in the betterhalf labs Logo

## Problem

The transparent logo asset currently used in the header, hero, and footer was cropped too tightly when the black background was removed — the top of the "b" (and the other tall letters) is flush against the image edge and looks cut off, so the wordmark reads like "petterhalf". The original uploaded file (`Cccvvv.png`, black square) has the full "b" intact.

## Fix

Rebuild the transparent logo from the original upload, keeping the "b" whole:

1. Take the original `Cccvvv.png` (1100×1100, white "betterhalf" / gray "labs" on black).
2. Convert the black background to transparency, crop to the wordmark text block, and leave a small margin above the "b" so nothing is clipped (only the bottom black area of the square is trimmed away).
3. Re-upload the result as the CDN asset and update `src/assets/betterhalflabs-logo.png.asset.json` so both the header and hero pick it up automatically.
4. Regenerate `public/favicon.png` from the same fixed source so the browser-tab icon matches.

## Verification

- Screenshot the homepage and compare header + hero logos: the "b" ascender is fully visible with a small gap above it.
- No layout changes expected — the logo keeps its aspect ratio; only the top padding is corrected.
