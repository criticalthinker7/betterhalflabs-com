import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowUpRight, LineChart, Clapperboard } from "lucide-react";

export const Route = createFileRoute("/products/investment-tracker")({
  staticData: { sitemap: true },
  component: InvestmentTrackerPage,
  head: () => ({
    meta: [
      { title: "Investment Tracker Calculators | BetterHalf Labs" },
      {
        name: "description",
        content:
          "Model compound investment growth and estimate Canadian production incentives with BetterHalf Labs' Investment Tracker calculators.",
      },
      { property: "og:title", content: "Investment Tracker Calculators | BetterHalf Labs" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content:
          "Project investment growth and estimate federal and provincial production recovery in one place.",
      },
      { property: "og:url", content: "/products/investment-tracker" },
    ],
    links: [{ rel: "canonical", href: "/products/investment-tracker" }],
  }),
});

const fmt = (n: number) =>
  n.toLocaleString("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });

function Field({
  label,
  value,
  onChange,
  prefix,
  suffix,
  min = 0,
  max,
  step = 1,
  placeholder = "Enter a value",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-card-foreground">{label}</span>
      <div className="mt-1.5 flex items-center rounded-md border border-input bg-background px-3 focus-within:border-primary">
        {prefix && <span className="text-sm text-muted-foreground">{prefix}</span>}
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent px-2 py-2 text-sm text-foreground outline-none"
        />
        {suffix && <span className="text-sm text-muted-foreground">{suffix}</span>}
      </div>
    </label>
  );
}

function GrowthCalculator() {
  const [initial, setInitial] = useState("");
  const [monthly, setMonthly] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");

  const result = useMemo(() => {
    if ([initial, monthly, rate, years].some((value) => value.trim() === "")) return null;
    const initialValue = Number(initial);
    const monthlyValue = Number(monthly);
    const annualRate = Number(rate);
    const yearCount = Number(years);
    if ([initialValue, monthlyValue, annualRate, yearCount].some((value) => !Number.isFinite(value) || value < 0)) return null;
    if (yearCount <= 0) return null;
    const r = annualRate / 100 / 12;
    const n = Math.round(yearCount * 12);
    let balance = initialValue;
    for (let i = 0; i < n; i++) balance = balance * (1 + r) + monthlyValue;
    const contributed = initialValue + monthlyValue * n;
    return { balance, contributed, growth: balance - contributed };
  }, [initial, monthly, rate, years]);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <Field label="Initial investment" value={initial} onChange={setInitial} prefix="$" step={500} placeholder="e.g. 10,000" />
        <Field label="Monthly contribution" value={monthly} onChange={setMonthly} prefix="$" step={50} placeholder="e.g. 500" />
        <Field label="Expected annual return" value={rate} onChange={setRate} suffix="%" max={100} step={0.5} placeholder="e.g. 7" />
        <Field label="Years to grow" value={years} onChange={setYears} suffix="yrs" max={100} placeholder="e.g. 20" />
      </div>
      <div className="flex flex-col justify-center gap-4 rounded-xl bg-secondary/60 p-6">
        <div>
          <p className="text-sm text-muted-foreground">Projected balance</p>
          <p className="mt-1 text-3xl font-bold text-gradient">{result ? fmt(result.balance) : "—"}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Total contributed</p>
            <p className="mt-1 text-lg font-semibold text-foreground">{result ? fmt(result.contributed) : "—"}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Investment growth</p>
            <p className="mt-1 text-lg font-semibold text-primary">{result ? fmt(result.growth) : "—"}</p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Assumes monthly compounding at a constant annual rate. For planning only — not financial advice.
        </p>
      </div>
    </div>
  );
}

const PROVINCES = [
  { name: "Ontario", rate: 0.35 },
  { name: "British Columbia", rate: 0.35 },
  { name: "Quebec", rate: 0.32 },
  { name: "Alberta", rate: 0.30 },
  { name: "Manitoba", rate: 0.57 },
  { name: "Nova Scotia", rate: 0.32 },
  { name: "Other province / territory", rate: 0.25 },
];

function IncentivesEstimator() {
  const [budget, setBudget] = useState("");
  const [labourPct, setLabourPct] = useState("");
  const [spendPct, setSpendPct] = useState("");
  const [province, setProvince] = useState(0);
  const [stream, setStream] = useState<"film" | "tv">("film");
  const [regional, setRegional] = useState(false);
  const [firstTime, setFirstTime] = useState(false);

  const result = useMemo(() => {
    if ([budget, labourPct, spendPct].some((value) => value.trim() === "")) return null;
    const budgetValue = Number(budget);
    const labourShare = Number(labourPct);
    const spendShare = Number(spendPct);
    if ([budgetValue, labourShare, spendShare].some((value) => !Number.isFinite(value) || value < 0)) return null;
    if (budgetValue <= 0 || labourShare > 100 || spendShare > 100) return null;
    const labour = budgetValue * (labourShare / 100);
    const spend = budgetValue * (spendShare / 100);
    // Federal CPTC-style credit: 25% of eligible Canadian labour, capped at 15% of budget
    const federal = Math.min(labour * 0.25, budgetValue * 0.15);
    // Provincial credit on local spend/labour with optional uplifts
    let provRate = PROVINCES[province]?.rate ?? 0.25;
    if (regional) provRate += 0.05;
    if (firstTime) provRate += 0.02;
    const provincial = Math.min(spend, labour) * Math.min(provRate, 0.65) * (stream === "tv" ? 1 : 0.95);
    return { federal, provincial, total: federal + provincial };
  }, [budget, labourPct, spendPct, province, stream, regional, firstTime]);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <Field label="Total production budget" value={budget} onChange={setBudget} prefix="$" step={50000} placeholder="e.g. 1,000,000" />
        <Field label="Eligible local labour share" value={labourPct} onChange={setLabourPct} suffix="%" max={100} placeholder="e.g. 60" />
        <Field label="Eligible local spend share" value={spendPct} onChange={setSpendPct} suffix="%" max={100} placeholder="e.g. 75" />
        <label className="block">
          <span className="text-sm font-medium text-card-foreground">Province / territory</span>
          <select
            value={province}
            onChange={(e) => setProvince(Number(e.target.value))}
            className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
          >
            {PROVINCES.map((p, i) => (
              <option key={p.name} value={i}>{p.name}</option>
            ))}
          </select>
        </label>
        <div>
          <span className="text-sm font-medium text-card-foreground">Production stream</span>
          <div className="mt-1.5 flex gap-2">
            {(["film", "tv"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStream(s)}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  stream === s
                    ? "bg-primary text-primary-foreground"
                    : "border border-input text-muted-foreground hover:bg-accent"
                }`}
              >
                {s === "film" ? "Film" : "Television"}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-4 pt-1">
          {[
            { label: "Regional uplift", value: regional, set: setRegional },
            { label: "First-time producer uplift", value: firstTime, set: setFirstTime },
          ].map(({ label, value, set }) => (
            <label key={label} className="flex cursor-pointer items-center gap-2 text-sm text-card-foreground">
              <input
                type="checkbox"
                checked={value}
                onChange={(e) => set(e.target.checked)}
                className="h-4 w-4 accent-[oklch(0.55_0.22_277)]"
              />
              {label}
            </label>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-center gap-4 rounded-xl bg-secondary/60 p-6">
        <div>
          <p className="text-sm text-muted-foreground">Estimated total recovery</p>
          <p className="mt-1 text-3xl font-bold text-gradient">{result ? fmt(result.total) : "—"}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Federal credits</p>
            <p className="mt-1 text-lg font-semibold text-foreground">{result ? fmt(result.federal) : "—"}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Provincial credits</p>
            <p className="mt-1 text-lg font-semibold text-primary">{result ? fmt(result.provincial) : "—"}</p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          This tool is a research summary, not tax or legal advice. Confirm current rates,
          eligibility, and stacking rules with the administering agency before budgeting.
        </p>
      </div>
    </div>
  );
}

function InvestmentTrackerPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <p className="text-xs font-medium tracking-[0.25em] text-primary uppercase">
        Plan with confidence
      </p>
      <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Investment Tracker — model growth, estimate recovery
      </h1>
      <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
        Two calculators in one place: project how your investments compound over
        time, and estimate Canadian production incentives for film and
        television budgets.
      </p>

      <section className="mt-14 rounded-2xl border border-border bg-card p-6 sm:p-10">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
            <Clapperboard className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-card-foreground">Production incentives estimator</h2>
            <p className="text-sm text-muted-foreground">Estimate federal and provincial recovery on a production budget.</p>
          </div>
        </div>
        <IncentivesEstimator />
      </section>

      <section className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-10">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
            <LineChart className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-card-foreground">Compound growth calculator</h2>
            <p className="text-sm text-muted-foreground">See where consistent investing takes you.</p>
          </div>
        </div>
        <GrowthCalculator />
      </section>

      <div className="mt-12 rounded-2xl border border-primary/40 bg-secondary/50 p-8 sm:p-10">
        <h2 className="text-2xl font-semibold text-foreground">
          Want the full tracker or a production conversation?
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          For partnerships, pilots, and product conversations, reach the team at
          BetterHalf Films.
        </p>
        <a
          href="https://www.betterhalffilms.com"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Visit betterhalffilms.com <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
