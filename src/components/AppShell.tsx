import { Link } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Shirt,
  Sparkles,
  UserRound,
  Layers,
  Plane,
  Heart,
  CalendarDays,
  ChartPie,
  Settings,
  Search,
  Bell,
} from "lucide-react";
import type { ReactNode } from "react";
import { Aurora } from "./Aurora";

const nav = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard, live: true },
  { label: "Wardrobe", to: "/wardrobe", icon: Shirt, live: true },
  { label: "Outfits", to: "/outfits", icon: Layers, live: true },
  { label: "Virtual Try-On", to: "/try-on", icon: UserRound, live: true },
  { label: "Recommendations", to: "/dashboard", icon: Sparkles, live: false },
  { label: "Travel Looks", to: "/dashboard", icon: Plane, live: false },
  { label: "Wishlist", to: "/dashboard", icon: Heart, live: false },
  { label: "Calendar", to: "/dashboard", icon: CalendarDays, live: false },
  { label: "Analytics", to: "/dashboard", icon: ChartPie, live: false },
  { label: "Settings", to: "/dashboard", icon: Settings, live: false },
];

export function AppShell({
  title,
  subtitle,
  children,
  aside,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="relative min-h-screen">
      <Aurora />
      <div className="mx-auto flex max-w-[110rem] gap-5 p-4 lg:p-6">
        <aside className="glass sticky top-6 hidden h-[calc(100vh-3rem)] w-64 shrink-0 flex-col rounded-3xl p-4 lg:flex">
          <Link to="/" className="mb-6 flex items-center gap-3 px-2 pt-2">
            <span className="aurora flex size-9 items-center justify-center rounded-2xl">
              <Sparkles className="size-4 text-primary-foreground" />
            </span>
            <span className="font-display text-base font-semibold tracking-tight">Aurea</span>
          </Link>
          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
            {nav.map((n, i) => (
              <Link
                key={`${n.label}-${i}`}
                to={n.to}
                activeProps={{ className: "bg-glass border-glass-border text-foreground" }}
                className="group flex items-center gap-3 rounded-2xl border border-transparent px-3 py-2.5 text-sm text-muted-foreground transition-all hover:bg-glass hover:text-foreground"
              >
                <n.icon className="size-4" />
                <span className="flex-1">{n.label}</span>
                {!n.live && (
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
                    soon
                  </span>
                )}
              </Link>
            ))}
          </nav>
          <div className="glass mt-4 rounded-2xl p-4">
            <p className="text-xs text-muted-foreground">Style Score</p>
            <p className="font-display text-2xl font-semibold">87<span className="text-muted-foreground text-base">/100</span></p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
              <div className="aurora h-full rounded-full" style={{ width: "87%" }} />
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="glass mb-5 flex flex-wrap items-center gap-3 rounded-3xl px-4 py-3">
            <div className="min-w-0 flex-1">
              <h1 className="font-display truncate text-lg font-semibold">{title}</h1>
              <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
            </div>
            <div className="glass flex items-center gap-2 rounded-full px-3 py-2 text-sm text-muted-foreground">
              <Search className="size-4" />
              <input
                className="w-40 bg-transparent outline-none placeholder:text-muted-foreground sm:w-56"
                placeholder="Ask: my white oversized shirt"
              />
            </div>
            <button className="glass flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground">
              <Bell className="size-4" />
            </button>
            <span className="aurora size-10 rounded-full" />
          </header>

          <div className="flex flex-col gap-5 xl:flex-row">
            <main className="min-w-0 flex-1">{children}</main>
            {aside && <div className="w-full shrink-0 xl:w-80">{aside}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
