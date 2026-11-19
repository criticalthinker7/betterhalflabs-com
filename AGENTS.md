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
- GreenScene's name, route path, status and interest-form mode live only in `src/lib/greenscene.ts`; pages read from it. Why: the product name is pending trademark review and must be swappable in one place.
- The GreenScene interest form has no backend; `INTEREST_FORM_MODE = "preview"` means it validates and stores nothing. Why: the owner must approve a form destination, privacy notice and operator details before any data is collected.
- Unit tests run with `bun run test` (vitest, standalone `vitest.config.ts`). Why: keeps tests independent of the app's build plugins.
