import { createFileRoute } from "@tanstack/react-router";
import { MapPin, CloudSun, Heart } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { outfits } from "@/data/wardrobe";

export const Route = createFileRoute("/_authenticated/_authenticated/outfits")({
  head: () => ({
    meta: [
      { title: "Outfit History — Aurea AI" },
      { name: "description", content: "A timeline of every look you've worn, with date, place, weather, mood and the reason it works." },
      { property: "og:title", content: "Outfit History — Aurea AI" },
      { property: "og:description", content: "Your full outfit timeline with weather, occasion and color-theory notes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Outfits,
});

function Outfits() {
  return (
    <AppShell title="Outfit History" subtitle="46 looks saved · 12 this month">
      <div className="flex flex-col gap-4">
        {outfits.map((o) => (
          <article key={o.id} className="glass glass-hover hover:glass-hover-on rounded-3xl p-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
              <span className="cta rounded-full px-3 py-1 font-medium text-primary-foreground">
                {o.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5" /> {o.place}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CloudSun className="size-3.5" /> {o.weather}
              </span>
              <span>Mood · {o.mood}</span>
              <Heart className="ml-auto size-4 fill-primary text-primary" />
            </div>
            <h2 className="mt-3 text-xl font-semibold">{o.title}</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {o.pieces.map((p) => (
                <span key={p} className="rounded-full bg-secondary px-3 py-1.5 text-xs">
                  {p}
                </span>
              ))}
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">{o.why}</p>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
