import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, CloudSun, Trash2, Sparkles } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Avatar3D, garmentsFrom } from "@/components/Avatar3D";
import { useItems, useOutfits, useProfile, useWardrobeMutations } from "@/hooks/useWardrobe";

export const Route = createFileRoute("/_authenticated/outfits")({
  head: () => ({
    meta: [
      { title: "Outfit History — NIVIROBE AI" },
      { name: "description", content: "Every saved look shown on your own 3D model, with date, place, weather and mood." },
      { property: "og:title", content: "Outfit History — NIVIROBE AI" },
      { property: "og:description", content: "Your outfit timeline, rendered on your 3D avatar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Outfits,
});

function Outfits() {
  const { data: outfits } = useOutfits();
  const { data: items } = useItems();
  const { data: profile } = useProfile();
  const { removeOutfit } = useWardrobeMutations();

  return (
    <AppShell
      title="Outfit History"
      subtitle={outfits.length ? `${outfits.length} look${outfits.length === 1 ? "" : "s"} saved` : "No looks saved yet"}
    >
      {outfits.length === 0 ? (
        <div className="glass flex flex-col items-center gap-3 rounded-3xl p-10 text-center">
          <Sparkles className="size-6 text-primary" />
          <h2 className="text-lg font-semibold">Nothing saved yet</h2>
          <p className="max-w-sm text-sm text-muted-foreground">
            Dress your 3D model in Try-On and save the look — it lands here with the date, place,
            weather and mood.
          </p>
          <Link to="/try-on" className="cta mt-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground">
            Open Try-On
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {outfits.map((o) => {
            const worn = items.filter((i) => (o.item_ids ?? []).includes(i.id));
            return (
              <article key={o.id} className="glass glass-hover hover:glass-hover-on rounded-3xl p-5">
                <div className="relative h-64 overflow-hidden rounded-2xl bg-secondary/60">
                  <div className="flex h-full items-end justify-center py-4">
                    <Avatar3D profile={profile} garments={garmentsFrom(worn)} />
                  </div>
                  <button
                    onClick={() => removeOutfit.mutate(o.id)}
                    aria-label={`Delete ${o.title}`}
                    className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-background/80 text-muted-foreground"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>

                <h2 className="mt-4 text-base font-semibold">{o.title}</h2>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-muted-foreground">
                  {o.worn_on && (
                    <span className="cta rounded-full px-2.5 py-1 font-medium text-primary-foreground">
                      {new Date(o.worn_on).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                    </span>
                  )}
                  {o.place && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3" /> {o.place}
                    </span>
                  )}
                  {o.weather && (
                    <span className="inline-flex items-center gap-1.5">
                      <CloudSun className="size-3" /> {o.weather}
                    </span>
                  )}
                  {o.mood && <span>Mood · {o.mood}</span>}
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {worn.map((w) => (
                    <span
                      key={w.id}
                      className="size-5 rounded-full border border-border"
                      style={{ background: w.swatch ?? "oklch(0.85 0.02 80)" }}
                      title={w.name}
                    />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </AppShell>
  );
}
