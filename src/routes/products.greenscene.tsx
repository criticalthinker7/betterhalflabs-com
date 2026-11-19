import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  Calculator,
  CloudSun,
  FileText,
  Landmark,
  Lock,
  MapPin,
  PackageOpen,
  Plug,
  Recycle,
  Route as RouteIcon,
  Scale,
  Sun,
  Sunrise,
  Utensils,
  ClipboardList,
  MapPinned,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AudioOverview } from "@/components/greenscene/AudioOverview";
import { InterestForm } from "@/components/greenscene/InterestForm";
import { PlanPreview } from "@/components/greenscene/PlanPreview";
import { GREENSCENE } from "@/lib/greenscene";

const GS = GREENSCENE.name;

export const Route = createFileRoute("/products/greenscene")({
  staticData: { sitemap: true },
  component: GreenScenePage,
  head: () => ({
    meta: [
      { title: `${GREENSCENE.name} — Canadian Production Sustainability Planning` },
      {
        name: "description",
        content: `${GREENSCENE.name} is in development to help Canadian film and television teams plan with local resources and document production sustainability decisions.`,
      },
      { property: "og:title", content: `${GREENSCENE.name} by BetterHalf Labs` },
      {
        property: "og:description",
        content:
          "Practical sustainability planning for Canadian productions. In development, beginning with a focused Ontario pilot.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: GREENSCENE.path },
    ],
    links: [{ rel: "canonical", href: GREENSCENE.path }],
  }),
});

const DECISIONS = [
  { Icon: Recycle, label: "Find reusable materials" },
  { Icon: Plug, label: "Confirm power options" },
  { Icon: Utensils, label: "Plan meals" },
  { Icon: Sun, label: "Make use of daylight" },
  { Icon: PackageOpen, label: "Arrange recovery after wrap" },
] as const;

const STEPS = [
  {
    title: "Add your production details",
    body: "Start with your Canadian location, shoot dates, team size and departmental requirements.",
  },
  {
    title: "Explore relevant options",
    body: "Review local-resource referrals, daylight information and practical actions matched to the production’s needs.",
  },
  {
    title: "Assign and record decisions",
    body: "Plan responsibilities, track actual activity and keep supporting evidence as the production progresses.",
  },
  {
    title: "Prepare a report for review",
    body: "Bring the plan, activity records, assumptions and evidence together for producer review and relevant reporting requirements.",
  },
] as const;

const CAPABILITIES = [
  {
    Icon: MapPinned,
    name: "GreenMap",
    body: "Discover source-linked resource referrals for reuse, rentals, transport, clean-power planning and appropriate waste pathways. Confirm availability and suitability with the provider.",
  },
  {
    Icon: Sunrise,
    name: "SunSync",
    body: "Plan with sunrise, sunset and daylight information for the production’s dates and location.",
  },
  {
    Icon: Scale,
    name: "EcoCompare",
    body: "Compare practical production options using stated inputs, boundaries and assumptions.",
  },
  {
    Icon: PackageOpen,
    name: "GreenWrap",
    body: "Organize leftover materials, identify potential destinations and record confirmed recovery outcomes.",
  },
  {
    Icon: Utensils,
    name: "EcoMeals",
    body: "Plan meal quantities, explore plant-forward options and identify food-rescue referrals.",
  },
  {
    Icon: CloudSun,
    name: "ClimateWatch",
    body: "View selected official weather information with clear timestamps, availability and forecast limits.",
  },
  {
    Icon: Calculator,
    name: "Canadian calculators",
    body: "Develop energy and transport estimates using transparent methods, with regional factors where appropriate and missing information clearly identified.",
  },
  {
    Icon: ClipboardList,
    name: "Production reports",
    body: "Prepare records that bring actions, actual activity and evidence together for producer review.",
  },
  {
    Icon: Landmark,
    name: "GreenFunding",
    body: "Explore relevant funding resources in a later phase, with a potential connection to CanGrants as the products develop.",
    laterPhase: true,
  },
] as const;

const PRIVACY_PLANS = [
  "Private company workspaces",
  "Controlled project access",
  "Clear choices for exporting and deleting information",
] as const;

const REGIONAL_FACTORS = [
  "Power sources",
  "Travel distances",
  "Resource availability",
  "Waste rules",
] as const;

const FAQ = [
  {
    q: `Is ${GS} available now?`,
    a: `${GS} is in development. We are preparing a focused Ontario pilot and inviting expressions of interest from Canadian production teams and resource providers.`,
  },
  {
    q: "Who is it for?",
    a: "The initial focus is independent film and television teams, including producers, production managers, location managers and sustainability coordinators. Broader content-production needs will be explored with users.",
  },
  {
    q: "Will it cover all of Canada?",
    a: "The product is being designed for Canadian locations. Verified local-resource coverage will expand in phases, beginning with London, Ontario.",
  },
  {
    q: "Does it rely on AI?",
    a: "The core approach centres on structured production information, source-linked resources and transparent calculations. Any AI assistance will have a specific, limited role and will be introduced with appropriate controls.",
  },
  {
    q: "Will its reports meet funding requirements?",
    a: `${GS} is being designed to help teams organize information for reporting. Requirements depend on the funder, program and production agreement. Producers will need to review the applicable requirements and their final report.`,
  },
  {
    q: `Will ${GS} certify a production as sustainable?`,
    a: "It does not currently offer independent sustainability certification. We are exploring a limited completion designation for documented production records, with clear criteria and scope.",
  },
  {
    q: "Is this a BetterHalf Labs product?",
    a: `Yes. ${GS} is being developed as a standalone product under BetterHalf Labs.`,
  },
] as const;

const primaryButton =
  "inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold tracking-[0.25em] text-eco uppercase">{children}</p>
  );
}

function GreenScenePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-eco-glow" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-survey-grid" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-eco/40 bg-eco-deep/20 px-3 py-1 text-xs font-medium text-eco">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-eco" />
              In development by BetterHalf Labs
            </p>
            <p className="mt-8 font-display text-xl font-semibold tracking-wide text-eco">{GS}</p>
            <h1 className="mt-3 text-4xl font-bold leading-[1.1] text-foreground sm:text-5xl lg:text-[3.4rem]">
              Practical sustainability planning for Canadian productions.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              We are developing {GS} to help film, television and content-production teams plan
              around their actual locations. The platform is designed to bring together useful
              local resources, departmental actions and production records, from preparation
              through wrap.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#interest" className={primaryButton}>
                Register your interest <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a
                href="#workflow"
                className="inline-flex items-center gap-2 rounded-md border border-eco/40 px-5 py-3 text-sm font-semibold text-eco transition-colors hover:bg-eco-deep/20 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                See the planned workflow <ArrowDown className="h-4 w-4" aria-hidden />
              </a>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0 text-eco" aria-hidden />
              Canada first. Beginning with a focused Ontario pilot.
            </p>
          </div>

          <aside
            aria-label={`${GS} at a glance`}
            className="rounded-lg border border-border bg-card/80 p-6 shadow-2xl backdrop-blur sm:p-8"
          >
            <p className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">
              At a glance
            </p>
            <dl className="mt-4 divide-y divide-border text-sm">
              {[
                ["Status", GREENSCENE.status],
                ["Built for", "Film, television and content-production teams"],
                ["First pilot", GREENSCENE.pilotLocation],
                ["Coverage", "Expands in phases"],
              ].map(([term, detail]) => (
                <div key={term} className="grid grid-cols-[110px_1fr] gap-4 py-3.5">
                  <dt className="text-muted-foreground">{term}</dt>
                  <dd className="font-medium text-foreground">{detail}</dd>
                </div>
              ))}
            </dl>
            <AudioOverview />
          </aside>
        </div>
      </section>

      {/* The production problem */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Kicker>The production problem</Kicker>
            <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
              Every location brings different decisions.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                A production team may need to find reusable materials, confirm power options, plan
                meals, make use of daylight and arrange appropriate recovery after wrap. The useful
                information is often spread across local services, industry resources and
                production records.
              </p>
              <p>
                {GS} is being designed to connect that information to the needs of a specific
                production, so teams can decide what is practical and identify what still needs
                confirmation.
              </p>
            </div>
          </div>
          <ul className="grid gap-3 self-center sm:grid-cols-2" aria-label="Decisions a location can bring">
            {DECISIONS.map(({ Icon, label }, index) => (
              <li
                key={label}
                className={`flex items-center gap-4 rounded-lg border border-border bg-card p-4 ${
                  index === DECISIONS.length - 1 ? "sm:col-span-2" : ""
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-eco-deep/25 text-eco">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="text-sm font-medium text-card-foreground">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Planned workflow */}
      <section id="workflow" className="scroll-mt-28 border-y border-border bg-card/30">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <Kicker>Planned workflow</Kicker>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold text-foreground sm:text-4xl">
            From production details to a documented plan
          </h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <li key={step.title} className="relative rounded-lg border border-border bg-card p-6">
                <p className="font-display text-3xl font-semibold text-eco">
                  <span className="sr-only">Step </span>
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-lg font-semibold text-card-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted-foreground">
            This is the intended workflow. Features and local coverage will be introduced in phases.
          </p>
        </div>
      </section>

      {/* Planned capabilities */}
      <section
        aria-labelledby="capabilities-heading"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24"
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-eco/40 bg-eco-deep/15 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-eco uppercase">
          Planned capabilities
        </p>
        <h2
          id="capabilities-heading"
          className="mt-5 max-w-2xl text-3xl font-semibold text-foreground sm:text-4xl"
        >
          Built around the work of a production team
        </h2>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((capability) => {
            const { Icon } = capability;
            return (
              <li key={capability.name} className="rounded-lg border border-border bg-card p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-eco-deep/25 text-eco">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  {"laterPhase" in capability && (
                    <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
                      Later phase
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-card-foreground">
                  {capability.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {capability.body}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* London example */}
      <section className="border-y border-border bg-card/30">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
          <div>
            <Kicker>An illustrative example</Kicker>
            <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
              One location. Three shooting days. A clearer plan.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Imagine a 20-person production preparing for three days in London, Ontario.{" "}
                {GS}’s intended workflow starts with the shoot dates and requirements, then helps
                the team organize relevant resources and actions: material reuse, power planning,
                daylight, meals and wrap arrangements.
              </p>
              <p>
                The team records what it chooses, what needs confirmation and what actually
                happens. Those records become the basis of a report that can be reviewed after the
                work is complete.
              </p>
            </div>
          </div>
          <figure>
            <PlanPreview />
            <figcaption className="mt-4 text-sm text-muted-foreground">
              Illustrative workflow using a fictional production. No live supplier availability or
              environmental result is shown.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Canadian context */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Kicker>Canadian context</Kicker>
            <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
              Local context matters.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Power sources, travel distances, resource availability and waste rules differ across
                Canada. {GS} is being designed around those regional differences, with source
                information and review dates that help teams understand what they are using.
              </p>
              <p>
                The first local-resource pilot will focus on London, Ontario. Coverage will expand
                in phases as information and workflows are reviewed.
              </p>
            </div>
            <p className="mt-6 border-l-2 border-border pl-4 text-sm text-muted-foreground">
              Government and industry resources may inform the product. Their inclusion does not
              imply a partnership or endorsement.
            </p>
          </div>

          <div className="space-y-5 self-center">
            <ul className="flex flex-wrap gap-2" aria-label="Regional differences">
              {REGIONAL_FACTORS.map((factor) => (
                <li
                  key={factor}
                  className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-card-foreground"
                >
                  {factor}
                </li>
              ))}
            </ul>
            <ol className="relative space-y-4 border-l border-border pl-6">
              <li className="relative rounded-lg border border-eco/40 bg-card p-5">
                <span
                  aria-hidden
                  className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-background bg-eco"
                />
                <p className="text-xs font-semibold tracking-widest text-eco uppercase">Pilot</p>
                <p className="mt-1 font-display text-lg font-semibold text-card-foreground">
                  London, Ontario
                </p>
                <p className="mt-1 text-sm text-muted-foreground">First local-resource pilot.</p>
              </li>
              <li className="relative rounded-lg border border-border bg-card/60 p-5">
                <span
                  aria-hidden
                  className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-background bg-muted-foreground/50"
                />
                <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                  Later phases
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-card-foreground">
                  Further Canadian locations
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Coverage expands in phases as information and workflows are reviewed.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Trust and privacy + Reporting and recognition */}
      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-2">
          <article className="rounded-lg border border-border bg-card p-7 sm:p-9">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-cool-deep/25 text-cool">
              <Lock className="h-5 w-5" aria-hidden />
            </span>
            <p className="mt-6 text-xs font-semibold tracking-[0.25em] text-cool uppercase">
              Trust and privacy
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-card-foreground sm:text-3xl">
              Production information deserves care.
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                Privacy is a design requirement for {GS}. We are planning private company
                workspaces, controlled project access and clear choices for exporting and deleting
                information. Any future AI-assisted document feature will need a specific purpose
                and appropriate controls.
              </p>
              <p>
                We will explain how account and production data are handled before teams are asked
                to share confidential material.
              </p>
            </div>
            <div className="mt-6 rounded-md border border-dashed border-border p-4">
              <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                Planned, not yet in place
              </p>
              <ul className="mt-3 space-y-2 text-sm text-foreground">
                {PRIVACY_PLANS.map((plan) => (
                  <li key={plan} className="flex items-center gap-2.5">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-cool" />
                    {plan}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="rounded-lg border border-border bg-card p-7 sm:p-9">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-foreground">
              <FileText className="h-5 w-5" aria-hidden />
            </span>
            <p className="mt-6 text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">
              Reporting and recognition
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-card-foreground sm:text-3xl">
              A record of the work behind the plan
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                {GS}’s reporting tools are intended to bring together production actions, actual
                activity, evidence and calculation assumptions. Teams will be able to review what
                was completed, what remains uncertain and which requirements need further attention.
              </p>
              <p>
                We are also exploring a clearly defined production-record completion designation.
                Any future designation will need to explain what was reviewed, who issued it and
                what it means.
              </p>
            </div>
            <p className="mt-6 rounded-md border border-dashed border-border p-4 text-sm text-foreground">
              {GS} is in development. It does not currently offer independent sustainability
              certification or guarantee acceptance by a funder.
            </p>
          </article>
        </div>
      </section>

      {/* Interest form */}
      <section id="interest" className="scroll-mt-28 border-t border-border bg-card/30">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <Kicker>Register your interest</Kicker>
            <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
              Help shape the first pilot.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              We would like to hear from Canadian producers, production managers, sustainability
              coordinators and resource providers. Register your interest in {GS} and tell us where
              you work.
            </p>
          </div>
          <InterestForm />
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-24">
        <Kicker>Questions</Kicker>
        <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
          Frequently asked questions
        </h2>
        <Accordion type="single" collapsible className="mt-10 border-t border-border">
          {FAQ.map((item) => (
            <AccordionItem key={item.q} value={item.q} className="border-border">
              <AccordionTrigger className="py-5 font-display text-base font-semibold text-foreground hover:text-eco hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Closing invitation */}
      <section className="px-4 pb-24 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-lg border border-eco/30 bg-card p-8 sm:p-12">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-eco-glow opacity-80" />
          <div className="relative max-w-2xl">
            <RouteIcon className="h-6 w-6 text-eco" aria-hidden />
            <h2 className="mt-5 text-3xl font-semibold text-foreground sm:text-4xl">
              Bring practical production experience to {GS}.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              If you work in Canadian production or provide relevant local resources, we would like
              to understand the decisions you face and the information you need.
            </p>
            <a href="#interest" className={`mt-8 ${primaryButton}`}>
              Register your interest <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
