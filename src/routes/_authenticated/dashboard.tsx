import { createFileRoute, Link } from "@tanstack/react-router";
import { Shirt, Footprints, Watch, Sparkles, CloudSun, Clock, ArrowRight, Loader2, MapPin } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { ItemCard } from "@/components/ItemCard";
import { items, outfits } from "@/data/wardrobe";
import { useLiveWeather, useStylistBrief } from "@/hooks/useLiveWeather";


export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Wardrobe Dashboard — Aurea AI" },
      { name: "description", content: "Your closet at a glance: totals, recently worn pieces, weather-aware picks and today's AI fashion tip." },
      { property: "og:title", content: "Wardrobe Dashboard — Aurea AI" },
      { property: "og:description", content: "Totals, recently worn pieces, weather-aware picks and daily AI styling tips." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const stats = [
  { label: "Clothes", value: 128, icon: Shirt },
  { label: "Shoes", value: 14, icon: Footprints },
  { label: "Accessories", value: 23, icon: Watch },
  { label: "Outfits saved", value: 46, icon: Sparkles },
];

function Dashboard() {
  return (
    <AppShell
      title="Good morning, Aariz"
      subtitle="29°C · Humid in Mumbai — light layers recommended"
      aside={<RecommendationPanel />}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="glass glass-hover hover:glass-hover-on rounded-3xl p-5">
            <s.icon className="size-5 text-primary" />
            <p className="font-display mt-4 text-3xl font-semibold">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <div className="glass rounded-3xl p-6 lg:col-span-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <CloudSun className="size-4 text-primary" /> Weather recommendation
          </div>
          <h2 className="mt-3 text-xl font-semibold">Ribbed Tank + Pleated Cream Trousers</h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Humidity is at 78%. Breathable cotton with a loose leg keeps airflow, and a light palette
            reflects the afternoon sun. Finish with the silver watch for a cool-tone accent.
          </p>
          <Link to="/try-on" className="cta mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground">
            Try it on <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="glass rounded-3xl p-6">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Sparkles className="size-4 text-primary" /> Fashion tip of the day
          </div>
          <p className="mt-3 text-sm leading-relaxed">
            Keep contrast low and texture high. Cream on white looks expensive when the fabrics
            differ — linen against knit, suede against cotton.
          </p>
        </div>
      </div>

      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recently added</h2>
          <Link to="/wardrobe" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            View wardrobe
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.slice(0, 4).map((i) => (
            <ItemCard key={i.id} item={i} />
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="mb-3 text-lg font-semibold">Recently worn</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {outfits.map((o) => (
            <div key={o.id} className="glass glass-hover hover:glass-hover-on rounded-3xl p-5">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="size-3.5" /> {o.date} · {o.place}
              </div>
              <h3 className="mt-2 text-base font-semibold">{o.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{o.pieces.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

function RecommendationPanel() {
  return (
    <div className="flex flex-col gap-4">
      <div className="glass rounded-3xl p-5">
        <h2 className="text-sm font-semibold">AI stylist picks</h2>
        <div className="mt-4 flex flex-col gap-4">
          {recommendations.map((r) => (
            <div key={r.id} className="rounded-2xl border border-glass-border p-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{r.title}</span>
                <span className="text-primary">{r.score}%</span>
              </div>
              <p className="mt-2 text-sm font-medium">{r.look}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{r.reason}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="glass rounded-3xl p-5">
        <h2 className="text-sm font-semibold">Ask your stylist</h2>
        <p className="mt-2 text-xs text-muted-foreground">
          “What should I wear for a date night?”
        </p>
        <div className="glass mt-4 flex items-center gap-2 rounded-full px-4 py-2.5">
          <input
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            placeholder="Type a question…"
          />
          <Sparkles className="size-4 text-primary" />
        </div>
      </div>
    </div>
  );
}
