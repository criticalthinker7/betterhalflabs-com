import { CalendarDays, MapPin, UsersRound, UtensilsCrossed } from "lucide-react";

type Status = "planned" | "assigned" | "confirm";

const INPUTS = [
  { Icon: MapPin, label: "Location", value: "London, ON" },
  { Icon: CalendarDays, label: "Shoot days", value: "3" },
  { Icon: UsersRound, label: "Team", value: "20 people" },
  { Icon: UtensilsCrossed, label: "Lunches", value: "60 servings" },
] as const;

const ACTIONS: { task: string; department: string; status: Status; source: string }[] = [
  {
    task: "Material reuse referrals",
    department: "Art department",
    status: "confirm",
    source: "Source review pending",
  },
  {
    task: "Power planning",
    department: "Electric",
    status: "planned",
    source: "Source reviewed · Oct 2026 (example)",
  },
  {
    task: "Daylight windows for shoot dates",
    department: "Camera",
    status: "planned",
    source: "Source reviewed · Oct 2026 (example)",
  },
  {
    task: "Lunches: 20 people × 3 days",
    department: "Catering",
    status: "assigned",
    source: "Source reviewed · Oct 2026 (example)",
  },
  {
    task: "Wrap recovery arrangements",
    department: "Production office",
    status: "confirm",
    source: "Source review pending",
  },
];

const STATUS: Record<Status, { label: string; className: string }> = {
  planned: { label: "Planned", className: "border-cool/40 text-cool" },
  assigned: { label: "Assigned", className: "border-eco/40 text-eco" },
  confirm: { label: "Needs confirmation", className: "border-primary/50 text-primary" },
};

/** Conceptual interface for the fictional London example. No real data or results. */
export function PlanPreview() {
  const toConfirm = ACTIONS.filter((action) => action.status === "confirm").length;

  return (
    <div
      role="img"
      aria-label="Illustrative production plan for a fictional 20-person, three-day shoot in London, Ontario, showing planning inputs, action statuses and source-review labels."
      className="overflow-hidden rounded-lg border border-border bg-background shadow-2xl"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-card px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          <p className="ml-2 text-xs font-medium text-muted-foreground">
            Production plan · Fictional production
          </p>
        </div>
        <span className="rounded-full border border-border px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-foreground uppercase">
          Illustrative
        </span>
      </div>

      <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
        {INPUTS.map(({ Icon, label, value }) => (
          <div key={label} className="bg-background p-4">
            <p className="flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
              <Icon className="h-3.5 w-3.5 text-eco" aria-hidden />
              {label}
            </p>
            <p className="mt-1.5 font-display text-lg font-semibold text-foreground">{value}</p>
          </div>
        ))}
      </div>

      <ul className="divide-y divide-border border-t border-border">
        {ACTIONS.map((action) => (
          <li key={action.task} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 px-4 py-3.5 sm:px-5">
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground">{action.task}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {action.department} · {action.source}
              </p>
            </div>
            <span
              className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS[action.status].className}`}
            >
              {STATUS[action.status].label}
            </span>
          </li>
        ))}
      </ul>

      <div className="border-t border-border bg-card/60 px-4 py-3 text-xs text-muted-foreground sm:px-5">
        {toConfirm} items need confirmation with the provider before the shoot.
      </div>
    </div>
  );
}
