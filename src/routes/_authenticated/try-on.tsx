import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Heart, ArrowUpRight, Loader2, Save, RotateCcw, Plus } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/AppShell";
import { Avatar3D, garmentsFrom } from "@/components/Avatar3D";
import { useItems, useProfile, useWardrobeMutations } from "@/hooks/useWardrobe";
import { useLiveWeather } from "@/hooks/useLiveWeather";

export const Route = createFileRoute("/_authenticated/try-on")({
  head: () => ({
    meta: [
      { title: "Virtual Try-On — NIVIROBE AI" },
      { name: "description", content: "Dress your own 3D model, swap pieces and save the looks that work." },
      { property: "og:title", content: "Virtual Try-On — NIVIROBE AI" },
      { property: "og:description", content: "Dress your 3D avatar and save outfits without trying anything on." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TryOn,
});

const moods = ["Effortless", "Bold", "Comfort", "Sharp"];

function TryOn() {
  const { data: profile } = useProfile();
  const { data: items } = useItems();
  const { saveOutfit, setFavorite } = useWardrobeMutations();
  const { data: weather } = useLiveWeather();
  const [selected, setSelected] = useState<string[]>([]);
  const [mood, setMood] = useState(moods[0]);
  const [title, setTitle] = useState("");

  const chosen = useMemo(() => items.filter((i) => selected.includes(i.id)), [items, selected]);
  const garments = useMemo(() => garmentsFrom(chosen), [chosen]);

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  async function save() {
    if (!chosen.length) return;
    try {
      await saveOutfit.mutateAsync({
        title: title.trim() || `${mood} look`,
        mood,
        worn_on: new Date().toISOString().slice(0, 10),
        place: weather?.city ?? null,
        weather: weather ? `${weather.tempC}°C · ${weather.description}` : null,
        item_ids: chosen.map((c) => c.id),
        pieces: chosen.map((c) => c.name),
      });
      toast.success("Look saved to your outfit history");
      setTitle("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save look");
    }
  }

  const setupDone = !!profile?.avatar_mode;

  return (
    <AppShell
      title="Outfit assistant"
      subtitle={
        setupDone
          ? profile?.avatar_mode === "video"
            ? "3D model from your 360° scan"
            : "3D model from your measurements"
          : "Set up your 3D model to start trying on"
      }
      aside={
        <div className="rounded-3xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold">Why this works</h2>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {chosen.length < 2
              ? "Pick at least two pieces to see the colour breakdown."
              : `${chosen.map((c) => c.color ?? c.name).join(", ")} sit close on the colour wheel, keeping contrast low and the silhouette long.`}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {chosen.map((c) => (
              <span
                key={c.id}
                className="size-8 rounded-full border border-border"
                style={{ background: c.swatch ?? "oklch(0.85 0.02 80)" }}
                title={c.color ?? c.name}
              />
            ))}
          </div>

          <div className="mt-5 border-t border-border pt-4">
            <p className="text-xs text-muted-foreground">Name this look</p>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Quiet luxury brunch"
              className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              {moods.map((m) => (
                <button
                  key={m}
                  onClick={() => setMood(m)}
                  className={`rounded-full px-3 py-1.5 text-xs ${m === mood ? "cta text-primary-foreground" : "border border-border text-muted-foreground"}`}
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              onClick={save}
              disabled={!chosen.length || saveOutfit.isPending}
              className="cta mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50"
            >
              {saveOutfit.isPending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
              Save this look
            </button>
          </div>
        </div>
      }
    >
      {/* Stage */}
      <div className="relative overflow-hidden rounded-4xl border border-border bg-secondary/60">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background/40 to-transparent" />

        <div className="absolute right-4 top-4 z-10 flex flex-col gap-3">
          <button
            onClick={() => setSelected([])}
            aria-label="Reset look"
            className="flex size-10 items-center justify-center rounded-full border border-border bg-card/90 text-muted-foreground transition-colors hover:text-foreground"
          >
            <RotateCcw className="size-4" />
          </button>
        </div>

        <div className="relative mx-auto flex h-[30rem] max-w-md items-end justify-center py-6">
          <Avatar3D profile={profile} garments={garments} />

          {chosen.slice(0, 3).map((c, i) => (
            <span
              key={c.id}
              className="absolute flex items-center gap-2 rounded-full border border-border bg-card/90 px-3 py-1.5 text-[11px] shadow-sm"
              style={{
                top: `${18 + i * 26}%`,
                left: i % 2 === 0 ? "2%" : "auto",
                right: i % 2 === 0 ? "auto" : "2%",
              }}
            >
              <span className="size-3 rounded-full" style={{ background: c.swatch ?? "#ddd" }} />
              {c.name}
              <ArrowUpRight className="size-3 text-muted-foreground" />
            </span>
          ))}
        </div>

        {!setupDone && (
          <div className="border-t border-border bg-card/70 px-5 py-4 text-sm">
            <p className="text-muted-foreground">
              This is a generic body. Build your real 3D model from a 360° video or your measurements.
            </p>
            <Link
              to="/avatar-setup"
              className="cta mt-3 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-primary-foreground"
            >
              Set up my 3D model
            </Link>
          </div>
        )}
      </div>

      {/* piece picker */}
      <div className="mt-5">
        <h2 className="mb-3 text-sm font-semibold text-muted-foreground">
          Tap pieces to dress your 3D model
        </h2>
        {items.length === 0 ? (
          <Link
            to="/wardrobe"
            className="flex flex-col items-center gap-2 rounded-3xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground"
          >
            <Plus className="size-5" />
            Your wardrobe is empty — add pieces to try them on.
          </Link>
        ) : (
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {items.map((i) => (
              <div
                key={i.id}
                className={`relative rounded-2xl border p-2 transition-all ${
                  selected.includes(i.id)
                    ? "border-foreground/25 bg-card"
                    : "border-border bg-card/50 opacity-70 hover:opacity-100"
                }`}
              >
                <button onClick={() => toggle(i.id)} className="block w-full text-left">
                  <span
                    className="block aspect-square rounded-xl"
                    style={{ background: i.swatch ?? "oklch(0.85 0.02 80)" }}
                  />
                  <span className="mt-2 block truncate text-[11px]">{i.name}</span>
                </button>
                <button
                  onClick={() => setFavorite.mutate({ id: i.id, favorite: !i.favorite })}
                  aria-label={i.favorite ? "Remove from favorites" : "Add to favorites"}
                  className="absolute right-3 top-3 flex size-7 items-center justify-center rounded-full bg-background/80"
                >
                  <Heart className={`size-3 ${i.favorite ? "fill-primary text-primary" : "text-muted-foreground"}`} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
