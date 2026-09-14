import { createFileRoute } from "@tanstack/react-router";
import { Award, Globe2, Rocket, Sparkles, Users } from "lucide-react";
import headshot from "../assets/gursimran-datla.jpg.asset.json";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About — BetterHalf Labs" },
      {
        name: "description",
        content:
          "BetterHalf Labs is a Canadian product studio founded by Gursimran Datla, building tools that help creators and communities find Canadian opportunities.",
      },
      { property: "og:title", content: "About — BetterHalf Labs" },
      {
        property: "og:description",
        content:
          "A Canadian product studio making it easier to discover and navigate Canadian opportunities — plus our 2026 award nominations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

const NOMINATIONS = [
  {
    Icon: Rocket,
    name: "Emerging Startup Award",
    tag: "Growth",
  },
  {
    Icon: Globe2,
    name: "Immigrant Founder Award",
    tag: "Founder",
  },
  {
    Icon: Sparkles,
    name: "Excellence in Tech & AI Award",
    tag: "Technology",
  },
  {
    Icon: Users,
    name: "Community Impact Award",
    tag: "Community",
  },
] as const;

function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 0%, oklch(0.55 0.22 277 / 0.2), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">
            About
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-foreground sm:text-5xl">
            Built in Canada, for the people building here
          </h1>
          <div className="mt-8 grid gap-6 text-base leading-relaxed text-muted-foreground md:grid-cols-2 sm:text-lg">
            <p>
              BetterHalf Labs is a Canadian product studio. We build proprietary
              software for creators, nonprofits, entrepreneurs, and communities —
              the people who do ambitious work without a back office behind them.
            </p>
            <p>
              The studio started with a simple goal: to make in Canada, and to
              make it easier to discover and navigate Canadian opportunities.
              Funding intelligence, financial planning, and social content all
              live under one roof, shaped by years of production and grant work
              rather than guesswork.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="flex items-center gap-5">
          <div className="h-px flex-1 bg-border" />
          <h2 className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">
            About us
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="mt-12 grid items-start gap-10 md:grid-cols-[300px_1fr] md:gap-14">
          <div className="mx-auto w-full max-w-[300px]">
            <img
              src={headshot.url}
              alt="Gursimran Datla, founder of BetterHalf Labs"
              width={1356}
              height={1357}
              loading="lazy"
              className="w-full rounded-lg border border-border object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-medium tracking-widest text-primary uppercase">
              Founder
            </p>
            <h3 className="mt-2 text-3xl font-semibold text-foreground">
              Gursimran Datla
            </h3>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Gursimran Datla is the founder of BetterHalf Labs and a producer
                at BetterHalf Films, where more than a decade of production work
                has covered everything from development and financing to
                delivery.
              </p>
              <p>
                That work led naturally into funding: verified through the Grant
                Professionals Association, Gursimran has guided creators and
                organizations through Canadian federal and provincial programs,
                tax credits, labs, and residencies — the same terrain CanGrants
                now maps in software.
              </p>
              <p>
                As an immigrant creator-founder, building from the ground up has
                meant a lot of learning, testing, and rebuilding along the way.
                BetterHalf Labs is the result: tools made in Canada for the
                communities Gursimran works alongside.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">
            Success
          </p>
          <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="max-w-2xl text-3xl font-semibold text-foreground sm:text-4xl">
              Four nominations at the 2026 Startup Growth Business Awards
            </h2>
            <p className="text-muted-foreground">
              Organized by Startup Growth Magazine.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {NOMINATIONS.map(({ Icon, name, tag }) => (
              <article
                key={name}
                className="group flex flex-col rounded-lg border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-5 text-xs font-medium tracking-widest text-primary uppercase">
                  {tag}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-card-foreground">
                  {name}
                </h3>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-lg border border-border bg-card/70 p-7 sm:p-9">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-primary">
              <Award className="h-5 w-5" />
            </div>
            <blockquote className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                "BetterHalf Labs started with a simple goal: to make in Canada,
                and to make it easier for creators, nonprofits, entrepreneurs,
                and communities to discover and navigate Canadian opportunities.
              </p>
              <p>
                As an immigrant creator-founder, building something from the
                ground up comes with plenty of learning, testing, rebuilding, and
                figuring things out along the way, so this recognition means a
                great deal to me. A sincere thank you to all the mentors,
                advisors, supporters, and early believers who have shared their
                time, feedback, and guidance."
              </p>
            </blockquote>
            <p className="mt-6 text-sm font-medium text-foreground">
              Gursimran Datla, Founder
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
