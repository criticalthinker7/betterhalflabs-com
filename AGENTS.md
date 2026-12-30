<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Word Wide Cinema uses a nested route layout with shared navigation, document styling and leaf-page metadata in `src/components/WordCinema.tsx`; screenshots are local responsive WebP files under `public/images/word-wide-cinema`. Why: keeps the game's three public pages consistent without changing other products or adding services.
- SetCycle's name, route path, status and interest-form mode live only in `src/lib/setcycle.ts`; pages read from it. Why: the product name is pending trademark review and must be swappable in one place.
- The SetCycle interest form has no backend; `INTEREST_FORM_MODE = "preview"` means it validates and stores nothing. Why: the owner must approve a form destination, privacy notice and operator details before any data is collected.
- Unit tests run with `bun run test` (vitest, standalone `vitest.config.ts`). Why: keeps tests independent of the app's build plugins.
- Homepage logo playback lives in `LogoReveal`, using CDN video and a matching final-frame poster with reduced-motion and playback-failure fallbacks; screen blending visually removes black from both media layers. Why: isolates media behavior, preserves light effects across browsers, and keeps the brand visible when animation cannot play.
