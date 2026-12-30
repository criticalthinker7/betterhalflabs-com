import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function cinemaHead(title: string, description: string, path: string) {
  const url = `https://betterhalflabs.com${path}`;
  return {
    meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { property: "og:url", content: url },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function CinemaLinks() {
  return (
    <nav aria-label="Word Wide Cinema links" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-cinema-gold">
      <Link to="/word-wide-cinema" className="underline-offset-4 hover:underline">Game overview</Link>
      <Link to="/word-wide-cinema/support" className="underline-offset-4 hover:underline">Game Support</Link>
      <Link to="/word-wide-cinema/privacy" className="underline-offset-4 hover:underline">Privacy Policy</Link>
      <Link to="/" className="underline-offset-4 hover:underline">BetterHalf Labs home</Link>
    </nav>
  );
}

export function GameScreen({ screen, alt, priority = false }: { screen: "puzzle" | "discovery" | "rewards"; alt: string; priority?: boolean }) {
  return <img src={`/images/word-wide-cinema/${screen}-1320.webp`} srcSet={`/images/word-wide-cinema/${screen}-768.webp 768w, /images/word-wide-cinema/${screen}-1320.webp 1320w`} sizes="(max-width: 767px) 90vw, 480px" width={1320} height={2868} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} className="block h-auto w-full rounded-xl border border-border shadow-xl" />;
}

export function CinemaDocument({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-cinema-gold">Word Wide Cinema · Betterhalf Games</p>
      <h1 className="mt-5 text-4xl text-cinema-gold sm:text-6xl">{title}</h1>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">BetterHalf Labs Ltd. · iPhone and iPad · Updated December 30, 2026</p>
      <div className="cinema-copy mt-8 text-base text-foreground sm:text-lg"><p>{intro}</p>{children}</div>
    </article>
  );
}