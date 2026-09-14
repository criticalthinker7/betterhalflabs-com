import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Clapperboard,
  Gamepad2,
  Sparkles,
  LineChart,
  Send,
} from "lucide-react";
import logoAsset from "../assets/betterhalflabs-logo.png.asset.json";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  component: Index,
  head: () => ({
    meta: [
      { title: "BetterHalf Labs — Canadian Product Studio" },
      {
        name: "description",
        content:
          "BetterHalf Labs builds software for creators: CanGrants funding intelligence, Investment Tracker, and OneMoment social post generation.",
      },
      { property: "og:title", content: "BetterHalf Labs — Canadian Product Studio" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content: "Software for creators: CanGrants, Investment Tracker, and OneMoment.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "BetterHalf Labs",
          url: "https://www.betterhalflabs.com",
          email: "contact@betterhalfilms.com",
          sameAs: [
            "https://www.instagram.com/betterhalflabs/",
            "https://www.linkedin.com/company/123094045/",
            "https://x.com/CdnArtGrants",
          ],
        }),
      },
    ],
  }),
});

const PRODUCTS = [
  {
    to: "/products/cangrants",
    Icon: Sparkles,
    name: "CanGrants",
    tag: "Funding intelligence",
    description:
      "Discover, evaluate, track, and apply for non-dilutive funding — grants, labs, residencies, and tax credits across Canada and beyond.",
  },
  {
    to: "/products/investment-tracker",
    Icon: LineChart,
    name: "Investment Tracker",
    tag: "Grow your money",
    description:
      "Model compound growth and estimate Canadian production incentives with built-in calculators for smarter planning.",
  },
  {
    to: "/products/onemoment",
    Icon: Send,
    name: "OneMoment",
    tag: "Social, simplified",
    description:
      "One-stop generation of social media posts — captions, hashtags, and formats tailored for every platform, from a single idea.",
  },
] as const;

const ABOUT = [
  {
    Icon: Clapperboard,
    name: "BetterHalf Films",
    tag: "Production expertise",
    description:
      "Production experts with more than 10 years of experience bringing ambitious stories from concept to screen.",
    href: "https://www.betterhalffilms.com",
  },
  {
    Icon: BadgeCheck,
    name: "Grant Consultations",
    tag: "Verified guidance",
    description:
      "Grant Professionals Association verified, with experience across Canadian federal and provincial funding programs.",
  },
  {
    Icon: Gamepad2,
    name: "Immersive",
    tag: "Games & partnerships",
    description:
      "We build games and create co-production partnerships for immersive, next-generation experiences.",
  },
] as const;

function Index() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 0%, oklch(0.55 0.22 277 / 0.25), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-24 text-center sm:px-6 sm:py-32">
          <img
            src={logoAsset.url}
            alt="BetterHalf Labs"
            className="mx-auto h-24 w-auto sm:h-32"
          />
          <h1 className="mx-auto mt-16 max-w-4xl text-4xl font-bold leading-tight text-foreground sm:mt-24 sm:text-6xl">
            A Canadian product studio{" "}
            <span className="text-gradient">building tools for creators</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Proprietary software for creators, organizations, and communities —
            funding intelligence, financial planning, and social content, all in
            one studio.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Explore products <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="mailto:contact@betterhalfilms.com"
              className="inline-flex items-center rounded-md border border-input px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              Contact us
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="flex items-center gap-5">
          <div className="h-px flex-1 bg-border" />
          <h2 className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">About us</h2>
          <div className="h-px flex-1 bg-border" />
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-2xl font-semibold text-foreground sm:text-4xl">
          Creative expertise, funding strategy, and immersive production.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ABOUT.map(({ Icon, name, tag, description, ...item }) => {
            const content = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  {"href" in item && (
                    <ArrowUpRight className="h-5 w-5 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  )}
                </div>
                <p className="mt-8 text-xs font-medium tracking-widest text-primary uppercase">{tag}</p>
                <h3 className="mt-2 text-2xl font-semibold text-card-foreground">{name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </>
            );

            return "href" in item ? (
              <a
                key={name}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-lg border border-border bg-card/70 p-7 transition-all hover:-translate-y-1 hover:border-primary/50"
              >
                {content}
              </a>
            ) : (
              <article key={name} className="group rounded-lg border border-border bg-card/70 p-7 transition-all hover:-translate-y-1 hover:border-primary/50">
                {content}
              </article>
            );
          })}
        </div>
      </section>

      <section id="products" className="mx-auto max-w-6xl border-t border-border px-4 py-20 sm:px-6 sm:py-24">
        <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">Our products</p>
        <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">Proprietary innovation</h2>
          <p className="text-muted-foreground">Three tools, one goal: give creators their time back.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PRODUCTS.map(({ to, Icon, name, tag, description }) => (
            <Link
              key={to}
              to={to}
              className="group flex flex-col rounded-lg border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-5 text-xs font-medium tracking-widest text-primary uppercase">
                {tag}
              </p>
              <h3 className="mt-1 text-xl font-semibold text-card-foreground">
                {name}
              </h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">
                {description}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                Explore {name}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
