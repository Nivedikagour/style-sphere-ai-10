import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { RotateCcw, ZoomIn, Share2, Save } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { items } from "@/data/wardrobe";
import heroAvatar from "@/assets/hero-avatar.jpg";

export const Route = createFileRoute("/_authenticated/_authenticated/try-on")({
  head: () => ({
    meta: [
      { title: "Virtual Try-On — Aurea AI" },
      { name: "description", content: "Dress your 3D avatar instantly, rotate 360°, compare looks and save the combinations that work." },
      { property: "og:title", content: "Virtual Try-On — Aurea AI" },
      { property: "og:description", content: "Dress your avatar, rotate 360° and save outfits without trying anything on." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TryOn,
});

function TryOn() {
  const [selected, setSelected] = useState<string[]>(["1", "2", "3"]);
  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const chosen = items.filter((i) => selected.includes(i.id));

  return (
    <AppShell
      title="Virtual Try-On"
      subtitle="Privacy Mode avatar · measurements synced"
      aside={
        <div className="glass rounded-3xl p-5">
          <h2 className="text-sm font-semibold">Why this works</h2>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {chosen.length < 2
              ? "Pick at least two pieces to see the color-theory breakdown."
              : `${chosen.map((c) => c.color).join(", ")} sit close on the color wheel, keeping contrast low and the silhouette long. Your skin tone leans warm, so cream reads softer than pure white.`}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {chosen.map((c) => (
              <span
                key={c.id}
                className="size-8 rounded-full border border-glass-border"
                style={{ background: c.swatch }}
                title={c.color}
              />
            ))}
          </div>
        </div>
      }
    >
      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <div className="glass relative overflow-hidden rounded-4xl p-3">
          <img
            src={heroAvatar}
            alt="3D avatar wearing the selected outfit"
            loading="lazy"
            width={1200}
            height={1408}
            className="h-[32rem] w-full rounded-3xl object-cover"
          />
          <div className="glass absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full p-1.5">
            {[RotateCcw, ZoomIn, Save, Share2].map((Icon, i) => (
              <button
                key={i}
                className="flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <Icon className="size-4" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold text-muted-foreground">
            Tap pieces to dress your avatar
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {items.map((i) => (
              <button
                key={i.id}
                onClick={() => toggle(i.id)}
                className={`glass rounded-2xl p-2 text-left transition-all ${
                  selected.includes(i.id) ? "ring-2 ring-ring" : "opacity-70 hover:opacity-100"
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
      </div>
    </AppShell>
  );
}
