import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Linkedin, Twitter, Youtube, Wand2, Hash } from "lucide-react";

export const Route = createFileRoute("/products/onemoment")({
  staticData: { sitemap: true },
  component: OneMomentPage,
  head: () => ({
    meta: [
      { title: "OneMoment — Social Posts, One Place | BetterHalf Labs" },
      {
        name: "description",
        content:
          "OneMoment is a one-stop solution for social media post generation — captions, hashtags, and platform-ready formats from a single idea.",
      },
      { property: "og:title", content: "OneMoment — Social Posts, One Place | BetterHalf Labs" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content:
          "Generate posts for every social platform from one place — captions, hashtags, and formats tailored per channel.",
      },
      { property: "og:url", content: "/products/onemoment" },
    ],
    links: [{ rel: "canonical", href: "/products/onemoment" }],
  }),
});

const PLATFORMS = [
  { Icon: Instagram, name: "Instagram" },
  { Icon: Twitter, name: "X" },
  { Icon: Linkedin, name: "LinkedIn" },
  { Icon: Youtube, name: "YouTube" },
];

function OneMomentPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <p className="text-xs font-medium tracking-[0.25em] text-primary uppercase">
        Social, simplified
      </p>
      <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        OneMoment — every post, from one moment
      </h1>
      <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
        A one-stop solution for social media post generation. Start with a
        single idea and get platform-ready posts — format, caption, and
        hashtags — for every channel at once.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
            <Wand2 className="h-5 w-5" />
          </div>
          <h2 className="mt-5 text-lg font-semibold text-card-foreground">
            One idea, every platform
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Describe your announcement, story, or campaign once. OneMoment
            adapts tone, length, and format to each platform's best practices.
          </p>
          <div className="mt-5 flex items-center gap-4 text-muted-foreground">
            {PLATFORMS.map(({ Icon, name }) => (
              <span key={name} className="flex items-center gap-1.5 text-xs">
                <Icon className="h-4 w-4 text-primary" /> {name}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
            <Hash className="h-5 w-5" />
          </div>
          <h2 className="mt-5 text-lg font-semibold text-card-foreground">
            Captions and hashtags included
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Ready-to-post captions with relevant hashtags, so you spend time on
            your craft — not on rewriting the same post five ways.
          </p>
        </div>
      </div>

      <div className="mt-12 rounded-2xl border border-primary/40 bg-secondary/50 p-8 sm:p-10">
        <h2 className="text-2xl font-semibold text-foreground">
          Interested in early access?
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          OneMoment is in active development. Reach out for pilots,
          partnerships, or product conversations.
        </p>
        <a
          href="mailto:contact@betterhalfilms.com"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Contact us <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
