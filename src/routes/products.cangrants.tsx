import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Search, Bot, ClipboardList } from "lucide-react";

export const Route = createFileRoute("/products/cangrants")({
  staticData: { sitemap: true },
  component: CanGrantsPage,
  head: () => ({
    meta: [
      { title: "CanGrants — Funding Intelligence | BetterHalf Labs" },
      {
        name: "description",
        content:
          "CanGrants is a Canadian-owned funding intelligence platform: grant discovery, an AI assistant, and an application tracker for creators and nonprofits.",
      },
      { property: "og:title", content: "CanGrants — Funding Intelligence | BetterHalf Labs" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content:
          "Discover, evaluate, track, and apply for non-dilutive funding across Canada and beyond.",
      },
      { property: "og:url", content: "/products/cangrants" },
    ],
    links: [{ rel: "canonical", href: "/products/cangrants" }],
  }),
});

const FEATURES = [
  {
    Icon: Search,
    title: "Grant discovery",
    body: "A curated database of arts grants, labs, residencies, tax credits, and funding programs across Canada and beyond.",
  },
  {
    Icon: Bot,
    title: "AI assistant",
    body: "Eligibility matching, project-summary support, proposal drafting, and artist-statement preparation in one workflow.",
  },
  {
    Icon: ClipboardList,
    title: "Application tracker",
    body: "Save opportunities, filter by deadline and discipline, and move applications from Not Started to Submitted.",
  },
];

function CanGrantsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <p className="text-xs font-medium tracking-[0.25em] text-primary uppercase">
        Flagship product
      </p>
      <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        CanGrants — funding intelligence for Canadian creators
      </h1>
      <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
        A Canadian-owned platform that helps artists, producers, nonprofits, and
        creative organizations discover, evaluate, track, and apply for
        non-dilutive funding opportunities.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {FEATURES.map(({ Icon, title, body }, i) => (
          <div key={title} className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-sm font-semibold text-muted-foreground">
                0{i + 1}
              </span>
            </div>
            <h2 className="mt-5 text-lg font-semibold text-card-foreground">{title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-primary/40 bg-secondary/50 p-8 sm:p-10">
        <h2 className="text-2xl font-semibold text-foreground">
          Try the live grants navigator
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Search arts funding opportunities and test the CanGrants workflow at
          Canadian Art Grants.
        </p>
        <a
          href="https://canadianartgrants.com"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Open canadianartgrants.com <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
