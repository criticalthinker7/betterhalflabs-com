import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useRouterState,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, Instagram, Linkedin, Twitter, Mail } from "lucide-react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import logoAsset from "../assets/betterhalflabs-logo.png.asset.json";
import { SETCYCLE } from "../lib/setcycle";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/betterhalflabs/", Icon: Instagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/123094045/", Icon: Linkedin },
  { label: "X", href: "https://x.com/CdnArtGrants", Icon: Twitter },
  { label: "Email", href: "mailto:contact@betterhalflabs.com", Icon: Mail },
];

const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
] as const;

const PRODUCTS = [
  { label: "CanGrants", to: "/products/cangrants" },
  { label: "Investment Tracker", to: "/products/investment-tracker" },
  { label: "OneMoment", to: "/products/onemoment" },
  { label: SETCYCLE.name, to: SETCYCLE.path, status: SETCYCLE.status },
  { label: "Word Wide Cinema", to: "/word-wide-cinema", status: "Coming soon" },
] as const;

function ProductLabel({ item }: { item: (typeof PRODUCTS)[number] }) {
  return (
    <span className="flex items-center justify-between gap-3">
      {item.label}
      {"status" in item && (
        <span className="rounded-full border border-eco/40 px-2 py-px text-[10px] font-medium tracking-wide text-eco uppercase">
          {item.status}
        </span>
      )}
    </span>
  );
}

function ProductsDropdown({ onProduct }: { onProduct: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className={`flex items-center gap-1 transition-colors hover:text-foreground ${
          onProduct ? "font-medium text-foreground" : ""
        }`}
      >
        Products
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-72 rounded-lg border border-border/60 bg-background p-1 shadow-xl">
          {PRODUCTS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              activeProps={{ className: "font-medium text-foreground" }}
            >
              <ProductLabel item={item} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const onProduct = pathname.startsWith("/products/");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2" aria-label="BetterHalf Labs home">
          <img src={logoAsset.url} alt="BetterHalf Labs" className="h-8 w-auto" />
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground font-medium" }}
            >
              {item.label}
            </Link>
          ))}
          <ProductsDropdown onProduct={onProduct} />
        </nav>
        <div className="flex items-center gap-3">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="text-muted-foreground transition-colors hover:text-cool"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
      <nav className="flex items-center gap-5 overflow-x-auto px-4 pb-3 text-sm text-muted-foreground md:hidden">
        {NAV.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="whitespace-nowrap transition-colors hover:text-foreground"
            activeProps={{ className: "text-foreground font-medium" }}
          >
            {item.label}
          </Link>
        ))}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-haspopup="true"
          onClick={() => setMobileOpen((value) => !value)}
          className={`flex shrink-0 items-center gap-1 whitespace-nowrap transition-colors hover:text-foreground ${
            onProduct ? "font-medium text-foreground" : ""
          }`}
        >
          Products
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              mobileOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </nav>
      {mobileOpen && (
        <div className="flex flex-col gap-1 border-t border-border/40 px-4 py-2 md:hidden">
          {PRODUCTS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              activeProps={{ className: "font-medium text-foreground" }}
            >
              <ProductLabel item={item} />
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 md:flex-row md:items-start md:justify-between md:gap-16">
        <div className="flex flex-col items-start gap-4">
          <img src={logoAsset.url} alt="BetterHalf Labs" className="h-7 w-auto opacity-80" />
          <p className="text-sm text-muted-foreground">
            A Canadian product studio.
          </p>
          <Link
            to="/about"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            About us
          </Link>
          <Link to="/word-wide-cinema" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Word Wide Cinema · Coming soon
          </Link>
          <div className="flex items-center gap-5">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="text-muted-foreground transition-colors hover:text-cool"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
          <a
            href="mailto:contact@betterhalflabs.com"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            contact@betterhalflabs.com
          </a>
        </div>
        <address className="shrink-0 not-italic text-sm leading-relaxed text-muted-foreground md:text-right">
          <span className="font-medium text-foreground">BetterHalf Labs</span>
          <br />
          ONRamp @ U of T Entrepreneurship,
          <br />
          Schwartz Reisman Innovation Campus,
          <br />
          108 College Street, Suite W754,
          <br />
          Toronto, ON, M5G 0C6
        </address>
      </div>
    </footer>
  );
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "BetterHalf Labs" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "google-site-verification", content: "VHlBU-z0WFIUEulyAhGDYP0RDv9mlmYdq8A_y_4O5h8" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap",
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
