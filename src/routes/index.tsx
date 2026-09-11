import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, LineChart, Send } from "lucide-react";
import logoAsset from "../assets/betterhalflabs-logo.png.asset.json";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "BetterHalf Labs — Canadian AI Product Studio" },
      {
        name: "description",
        content:
          "BetterHalf Labs builds AI-powered tools for creators: CanGrants funding intelligence, Investment Tracker, and OneMoment social post generation.",
      },
      { property: "og:title", content: "BetterHalf Labs — Canadian AI Product Studio" },
      {
        property: "og:description",
        content:
          "AI-powered tools for creators: CanGrants, Investment Tracker, and OneMoment.",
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
            className="mx-auto h-16 w-auto sm:h-20"
          />
          <p className="mt-8 text-xs font-medium tracking-[0.25em] text-primary uppercase">
            Scarborough, Ontario · Canadian-owned IP
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            A Canadian AI product studio{" "}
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

      <section id="products" className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
          Our products
        </h2>
        <p className="mt-2 text-muted-foreground">
          Three tools, one goal: give creators their time back.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PRODUCTS.map(({ to, Icon, name, tag, description }) => (
            <Link
              key={to}
              to={to}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_50px_-20px_oklch(0.55_0.22_277/0.4)]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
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
                Learn more
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
