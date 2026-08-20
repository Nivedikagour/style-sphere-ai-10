import { createFileRoute, Link } from "@tanstack/react-router";
import { Shirt, Footprints, Watch, Sparkles, CloudSun, Clock, ArrowRight, Loader2, MapPin } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { ItemCard } from "@/components/ItemCard";
import { items, outfits } from "@/data/wardrobe";
import { useLiveWeather, useStylistBrief } from "@/hooks/useLiveWeather";
import type { StylistPick } from "@/lib/stylist.functions";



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

const wardrobeNames = items.map((i) => i.name);

function Dashboard() {
  const { data: weather, isLoading: weatherLoading, denied } = useLiveWeather();
  const { data: brief, isLoading: briefLoading } = useStylistBrief(wardrobeNames);

  const subtitle = weather
    ? `${weather.tempC}°C · ${weather.description} in ${weather.city}`
    : denied
      ? "Turn on location for weather-aware picks"
      : "Reading your local weather…";

  return (
    <AppShell
      title="Good morning"
      subtitle={subtitle}
      aside={<RecommendationPanel picks={brief?.picks ?? []} loading={briefLoading} />}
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
            {weather && (
              <span className="ml-auto inline-flex items-center gap-1">
                <MapPin className="size-3.5" /> {weather.city}
                {weather.country ? `, ${weather.country}` : ""}
              </span>
            )}
          </div>
          <h2 className="mt-3 text-xl font-semibold">
            {briefLoading || weatherLoading ? (
              <span className="inline-flex items-center gap-2 text-muted-foreground">
                <Loader2 className="size-4 animate-spin" /> Styling for today…
              </span>
            ) : (
              (brief?.headline ?? "Turn on location for weather-aware picks")
            )}
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
            {weather
              ? `Feels like ${weather.feelsLikeC}°C, humidity ${weather.humidity}%, wind ${weather.windKph} km/h. ${brief?.picks[0]?.why ?? ""}`
              : "Allow location access and Aurea will match today's weather and local trends to your wardrobe."}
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
            {brief?.tip ?? "Keep contrast low and texture high — linen against knit always reads expensive."}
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

function RecommendationPanel({ picks, loading }: { picks: StylistPick[]; loading: boolean }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="glass rounded-3xl p-5">
        <h2 className="text-sm font-semibold">AI stylist picks</h2>
        <div className="mt-4 flex flex-col gap-4">
          {loading && (
            <p className="inline-flex items-center gap-2 text-xs text-muted-foreground">
              <Loader2 className="size-3.5 animate-spin" /> Reading today's trends…
            </p>
          )}
          {!loading && picks.length === 0 && (
            <p className="text-xs text-muted-foreground">
              Allow location to get weather- and trend-aware picks.
            </p>
          )}
          {picks.map((r) => (
            <div key={r.look} className="rounded-2xl border border-glass-border p-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Trending</span>
                <span className="text-primary">{r.trend}</span>
              </div>
              <p className="mt-2 text-sm font-medium">{r.look}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{r.why}</p>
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
