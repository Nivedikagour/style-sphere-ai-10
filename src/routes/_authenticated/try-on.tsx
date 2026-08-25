import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { RotateCcw, Plus, Minus, Heart, ArrowUpRight, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { items } from "@/data/wardrobe";
import heroAvatar from "@/assets/hero-avatar.jpg.asset.json";

export const Route = createFileRoute("/_authenticated/try-on")({
  head: () => ({
    meta: [
      { title: "Virtual Try-On — Aurea AI" },
      { name: "description", content: "Dress your avatar on a calm cream stage, swap pieces, rotate the look and save the combinations that work." },
      { property: "og:title", content: "Virtual Try-On — Aurea AI" },
      { property: "og:description", content: "Dress your avatar, swap pieces and save outfits without trying anything on." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TryOn,
});

const looks = ["Quiet luxury", "Acubi soft", "Street casual", "Off-duty", "Weekend linen"];

function TryOn() {
  const [selected, setSelected] = useState<string[]>(["1", "2", "3"]);
  const [look, setLook] = useState(looks[0]);
  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const chosen = items.filter((i) => selected.includes(i.id));

  return (
    <AppShell
      title="Outfit assistant"
      subtitle="Privacy Mode avatar · measurements synced"
      aside={
        <div className="rounded-3xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold">Why this works</h2>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {chosen.length < 2
              ? "Pick at least two pieces to see the colour breakdown."
              : `${chosen.map((c) => c.color).join(", ")} sit close on the colour wheel, keeping contrast low and the silhouette long.`}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {chosen.map((c) => (
              <span
                key={c.id}
                className="size-8 rounded-full border border-border"
                style={{ background: c.swatch }}
                title={c.color}
              />
            ))}
          </div>
        </div>
      }
    >
      {/* Stage */}
      <div className="relative overflow-hidden rounded-4xl border border-border bg-secondary/60">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background/40 to-transparent" />

        {/* left avatar chips */}
        <div className="absolute left-4 top-4 z-10 flex flex-col gap-3">
          <button className="flex size-16 flex-col items-center justify-center rounded-2xl border border-border bg-card/90 text-[10px] text-muted-foreground">
            <span className="mb-1 size-6 rounded-full bg-accent" />
            You
          </button>
          <button className="flex size-16 items-center justify-center rounded-2xl border border-border bg-card/70 text-[10px] text-muted-foreground">
            Hair
          </button>
        </div>

        {/* right controls */}
        <div className="absolute right-4 top-4 z-10 flex flex-col gap-3">
          {[Heart, RotateCcw, Plus, Minus].map((Icon, i) => (
            <button
              key={i}
              className="flex size-10 items-center justify-center rounded-full border border-border bg-card/90 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icon className="size-4" />
            </button>
          ))}
        </div>

        <div className="relative mx-auto flex h-[30rem] max-w-md items-end justify-center">
          <img
            src={heroAvatar.url}
            alt="Avatar wearing the selected outfit"
            loading="lazy"
            width={1200}
            height={1408}
            className="h-full w-auto object-contain"
          />
          <div className="absolute bottom-6 left-1/2 h-6 w-40 -translate-x-1/2 rounded-full bg-foreground/10 blur-xl" />

          {/* floating piece labels */}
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
              <span className="size-3 rounded-full" style={{ background: c.swatch }} />
              {c.name}
              <ArrowUpRight className="size-3 text-muted-foreground" />
            </span>
          ))}
        </div>

        {/* look carousel */}
        <div className="border-t border-border bg-card/70 px-4 py-4">
          <div className="flex gap-4 overflow-x-auto pb-1">
            {looks.map((l) => (
              <button
                key={l}
                onClick={() => setLook(l)}
                className="flex shrink-0 flex-col items-center gap-2 text-[11px]"
              >
                <span
                  className={`size-16 rounded-full border transition-all ${
                    look === l
                      ? "scale-105 border-foreground/30 bg-accent"
                      : "border-border bg-secondary opacity-70"
                  }`}
                />
                <span className={look === l ? "text-foreground" : "text-muted-foreground"}>{l}</span>
              </button>
            ))}
          </div>
          <button className="mt-3 inline-flex items-center gap-1 rounded-full border border-border px-4 py-2 text-xs">
            More looks like this <ChevronRight className="size-3" />
          </button>
        </div>
      </div>

      {/* piece picker */}
      <div className="mt-5">
        <h2 className="mb-3 text-sm font-semibold text-muted-foreground">
          Tap pieces to dress your avatar
        </h2>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {items.map((i) => (
            <button
              key={i.id}
              onClick={() => toggle(i.id)}
              className={`rounded-2xl border p-2 text-left transition-all ${
                selected.includes(i.id)
                  ? "border-foreground/25 bg-card"
                  : "border-border bg-card/50 opacity-70 hover:opacity-100"
              }`}
            >
              <span
                className="block aspect-square rounded-xl"
                style={{ background: i.swatch }}
              />
              <span className="mt-2 block truncate text-[11px]">{i.name}</span>
            </button>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
