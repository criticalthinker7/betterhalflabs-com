import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { CinemaLinks } from "@/components/WordCinema";

export const Route = createFileRoute("/word-wide-cinema")({ staticData: { sitemap: false }, component: CinemaLayout });

function CinemaLayout() {
  return (
    <div className="cinema">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 border-b border-border px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <Link to="/word-wide-cinema" className="font-editorial text-xl font-bold text-cinema-gold">Word Wide Cinema</Link>
        <CinemaLinks />
      </div>
      <Outlet />
      <div className="mx-auto max-w-6xl border-t border-border px-5 py-9 sm:px-8">
        <CinemaLinks />
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Betterhalf Games · Operated by BetterHalf Labs Ltd.<br />Free · Coming soon for iPhone and iPad. Not yet released.</p>
      </div>
    </div>
  );
}