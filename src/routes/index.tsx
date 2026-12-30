import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Clapperboard,
  Gamepad2,
  Leaf,
  Sparkles,
  LineChart,
  Send,
} from "lucide-react";
import { LogoReveal } from "@/components/LogoReveal";
import communitechLogo from "../assets/communitech-logo.png.asset.json";
import fastlaneBadge from "../assets/vector-fastlane-badge.png.asset.json";
import uoftLogo from "../assets/uoft-entrepreneurship-logo.png.asset.json";
import googleStartupsLogo from "../assets/google-for-startups-cloud-program.png.asset.json";
import nvidiaInceptionBadge from "../assets/nvidia-inception-badge.png.asset.json";
import auth0Logo from "../assets/auth0-logo.svg.asset.json";
import { SETCYCLE } from "@/lib/setcycle";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  component: Index,
  head: () => ({
    meta: [
      { title: "BetterHalf Labs — Canadian Product Studio" },
      {
        name: "description",
        content:
          "BetterHalf Labs, an NVIDIA Inception program member, builds practical technology for Canada's creative future: CanGrants, Investment Tracker, OneMoment, and SetCycle (in development).",
      },
      { property: "og:title", content: "BetterHalf Labs — Canadian Product Studio" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content:
          "Useful technology across funding, creative work and sustainable production. Supported by the Google for Startups Cloud Program, NVIDIA Inception and Auth0 for Startups.",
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
          email: "contact@betterhalflabs.com",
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
    tag: "Funding technology",
    status: null,
    description:
      "Discover, evaluate, track, and apply for non-dilutive funding — grants, labs, residencies, and tax credits across Canada and beyond.",
  },
  {
    to: "/products/investment-tracker",
    Icon: LineChart,
    name: "Investment Tracker",
    tag: "Grow your money",
    status: null,
    description:
      "Model compound growth and estimate Canadian production incentives with built-in calculators for smarter planning.",
  },
  {
    to: "/products/onemoment",
    Icon: Send,
    name: "OneMoment",
    tag: "Creative technology",
    status: null,
    description:
      "One-stop generation of social media posts — captions, hashtags, and formats tailored for every platform, from a single idea.",
  },
  {
    to: SETCYCLE.path,
    Icon: Leaf,
    name: SETCYCLE.name,
    tag: "Sustainable production technology",
    status: SETCYCLE.status,
    description:
      "A platform in development to help Canadian production teams connect locations with practical sustainability planning, local resources and documented production decisions.",
  },
  {
    to: "/word-wide-cinema",
    Icon: Gamepad2,
    name: "Word Wide Cinema",
    tag: "Betterhalf Games",
    status: "Coming soon",
    description: "A free film word search for iPhone and iPad. Explore 25 levels across five cinema traditions, with illustrated discoveries, film facts and rewards. Not yet released.",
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

const INCUBATORS = [
  {
    name: "University of Toronto Entrepreneurship",
    tag: "SICIEEIL incubator & ONRamp member",
    description:
      "Part of the Sam Ibrahim Centre (SICIEEIL) incubator at UTSC, and an ONRamp member at the Schwartz Reisman Innovation Campus.",
    logo: uoftLogo.url,
    alt: "University of Toronto Entrepreneurship logo",
    light: false,
  },
  {
    name: "Vector Institute — FastLane",
    tag: "Active Member",
    description:
      "Part of the Vector Institute's FastLane program, connecting with Canada's AI research and talent ecosystem.",
    logo: fastlaneBadge.url,
    alt: "Vector Institute FastLane Active Member badge",
    light: false,
  },
  {
    name: "Communitech",
    tag: "Waterloo tech community",
    description:
      "Member of Communitech, the Waterloo Region hub supporting Canadian tech companies from startup to scale.",
    logo: communitechLogo.url,
    alt: "Communitech logo",
    light: true,
  },
] as const;

// Add future partners here; cards flow into new rows automatically.
const PARTNERS = [
  {
    name: "Google for Startups Cloud Program",
    tag: "Cloud infrastructure",
    description:
      "A member of the Google for Startups Cloud Program, building our products on Google Cloud infrastructure.",
    logo: googleStartupsLogo.url,
    alt: "Google for Startups Cloud Program logo",
    logoClass: "max-h-full",
  },
  {
    name: "NVIDIA Inception",
    tag: "AI & accelerated computing",
    description:
      "BetterHalf Labs is a member of the NVIDIA Inception program, which supports startups advancing AI and accelerated computing.",
    logo: nvidiaInceptionBadge.url,
    alt: "NVIDIA Inception Program member badge",
    logoClass: "max-h-full",
  },
  {
    name: "Auth0 for Startups",
    tag: "Secure identity",
    description:
      "Part of Auth0 for Startups, helping us build secure, reliable sign-in experiences into our products.",
    logo: auth0Logo.url,
    alt: "Auth0 logo",
    logoClass: "max-h-8",
  },
] as const;

function Index() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-studio-glow"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <LogoReveal />
          <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-bold leading-tight text-foreground sm:mt-12 sm:text-6xl">
            Building tools for{" "}
            <span className="text-gradient">Canada’s creative future.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            BetterHalf Labs develops practical digital products that help artists and creative sector
            find opportunities, shape ideas and make informed decisions. Our work
            brings together funding technology, creative tools and sustainability
            planning.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Explore our products <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/about"
              className="inline-flex items-center rounded-md border border-cool/40 px-5 py-2.5 text-sm font-medium text-cool transition-colors hover:bg-cool/10 hover:text-foreground"
            >
              About BetterHalf Labs
            </Link>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="flex items-center gap-5">
          <div className="h-px flex-1 bg-border" />
          <h2 className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">About us</h2>
          <div className="h-px flex-1 bg-border" />
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-[1fr_1.3fr] md:gap-14">
          <h3 className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            Building with Canada in mind
          </h3>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Canadian users work within distinct communities, industries and
              systems. We develop products around that context, with attention to
              regional information, practical workflows and the decisions people
              need to make.
            </p>
            <p>
              With{" "}
              <Link to={SETCYCLE.path} className="font-medium text-eco underline-offset-4 hover:underline">
                {SETCYCLE.name}
              </Link>
              , we are extending that approach to production sustainability:
              helping creative teams plan responsibly and keep a clearer record of
              the choices they make.
            </p>
          </div>
        </div>
        <p className="mt-16 text-xl font-semibold text-foreground sm:text-2xl">
          Creative expertise, funding strategy, and immersive production.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {ABOUT.map(({ Icon, name, tag, description, ...item }) => {
            const content = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-cool-deep/25 text-cool">
                    <Icon className="h-5 w-5" />
                  </div>
                  {"href" in item && (
                    <ArrowUpRight className="h-5 w-5 text-cool transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  )}
                </div>
                <p className="mt-8 text-xs font-medium tracking-widest text-cool uppercase">{tag}</p>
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

      <section id="products" className="scroll-mt-24 mx-auto max-w-6xl border-t border-border px-4 py-20 sm:px-6 sm:py-24">
        <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">Our products</p>
        <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1.3fr] md:items-end md:gap-14">
          <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
            Products with a practical purpose
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            We build around specific problems: finding relevant opportunities,
            supporting creative work and making production decisions easier to plan
            and document. Each product has its own focus, connected by the same
            commitment to useful design and clear information.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map(({ to, Icon, name, tag, status, description }) => (
            <Link
              key={to}
              to={to}
              className={`group flex flex-col rounded-lg border bg-card p-7 transition-all hover:-translate-y-1 motion-reduce:transform-none ${
                status ? "border-eco/30 hover:border-eco/60" : "border-border hover:border-primary/50"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-lg ${
                    status ? "bg-eco-deep/25 text-eco" : "bg-secondary text-primary"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                {status && (
                  <span className="rounded-full border border-eco/40 bg-eco-deep/20 px-2.5 py-0.5 text-xs font-medium text-eco">
                    {status}
                  </span>
                )}
              </div>
              <p
                className={`mt-5 text-xs font-medium tracking-widest uppercase ${
                  status ? "text-eco" : "text-primary"
                }`}
              >
                {tag}
              </p>
              <h3 className="mt-1 text-xl font-semibold text-card-foreground">
                {name}
              </h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">
                {description}
              </p>
              <span
                className={`mt-5 inline-flex items-center gap-1.5 text-sm font-medium ${
                  status ? "text-eco" : "text-primary"
                }`}
              >
                Explore {name}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="incubators" className="scroll-mt-24 mx-auto max-w-6xl border-t border-border px-4 py-20 sm:px-6 sm:py-24">
        <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">Incubators &amp; ecosystem</p>
        <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1.3fr] md:items-end md:gap-14">
          <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
            Backed by Canada’s innovation community
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            BetterHalf Labs grows within some of Canada’s leading entrepreneurship
            and AI programs — communities that shape how we build, test and scale
            our products.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INCUBATORS.map(({ name, tag, description, logo, alt, light }) => (
            <article
              key={name}
              className="flex flex-col rounded-lg border border-border bg-card/70 p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className={`flex h-20 w-full items-center justify-center overflow-hidden rounded-lg ${
                    light ? "bg-foreground/95 px-4 py-3" : ""
                  }`}
                >
                  <img
                    src={logo}
                    alt={alt}
                    className="max-h-full w-auto max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
              </div>
              <p className="mt-4 text-xs font-medium tracking-widest text-cool uppercase">{tag}</p>
              <h3 className="mt-2 text-lg font-semibold text-card-foreground">{name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="partners" className="scroll-mt-24 mx-auto max-w-6xl border-t border-border px-4 py-20 sm:px-6 sm:py-24">
        <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">Startup Partners</p>
        <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1.3fr] md:items-end md:gap-14">
          <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
            Supported by global technology leaders
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            BetterHalf Labs is supported by startup programs from leading technology
            companies, giving us access to cloud infrastructure, AI resources and
            secure identity tools as we build.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PARTNERS.map(({ name, tag, description, logo, alt, logoClass }) => (
            <article
              key={name}
              className="flex flex-col rounded-lg border border-border bg-card/70 p-5"
            >
              <div className="flex h-20 w-full items-center justify-center overflow-hidden rounded-lg bg-logo-plate px-4 py-3">
                <img
                  src={logo}
                  alt={alt}
                  className={`${logoClass} w-auto max-w-full object-contain`}
                  loading="lazy"
                />
              </div>
              <p className="mt-4 text-xs font-medium tracking-widest text-cool uppercase">{tag}</p>
              <h3 className="mt-2 text-lg font-semibold text-card-foreground">{name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
        <p className="mt-10 text-xs leading-relaxed text-muted-foreground/80">
          © 2026 NVIDIA, the NVIDIA logo, and NVIDIA Inception are trademarks and/or
          registered trademarks of NVIDIA Corporation in the U.S. and other countries.
        </p>
      </section>
    </div>
  );
}
