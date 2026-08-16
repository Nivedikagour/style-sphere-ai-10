import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Upload } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { ItemCard } from "@/components/ItemCard";
import { categories, items } from "@/data/wardrobe";

export const Route = createFileRoute("/_authenticated/_authenticated/wardrobe")({
  head: () => ({
    meta: [
      { title: "My Wardrobe — Aurea AI" },
      { name: "description", content: "Every piece you own, auto-tagged by AI with color, fabric, season and wear count." },
      { property: "og:title", content: "My Wardrobe — Aurea AI" },
      { property: "og:description", content: "Browse your digitized closet by category, season and color." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Wardrobe,
});

function Wardrobe() {
  const [active, setActive] = useState<string>("All");
  const list = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <AppShell title="My Wardrobe" subtitle={`${items.length} pieces digitized · 4 need laundry`}>
      <div className="glass mb-5 flex flex-wrap items-center gap-2 rounded-3xl p-3">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full px-4 py-2 text-sm transition-all ${
              active === c
                ? "cta font-medium text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
        <button className="glass ml-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm">
          <Plus className="size-4" /> Custom category
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <button className="glass glass-hover hover:glass-hover-on flex min-h-64 flex-col items-center justify-center gap-3 rounded-3xl p-6 text-center">
          <span className="cta flex size-12 items-center justify-center rounded-2xl">
            <Upload className="size-5 text-primary-foreground" />
          </span>
          <span className="text-sm font-medium">Upload clothing</span>
          <span className="text-xs text-muted-foreground">
            AI removes the background and detects brand, color, fabric and pattern.
          </span>
        </button>
        {list.map((i) => (
          <ItemCard key={i.id} item={i} />
        ))}
      </div>
    </AppShell>
  );
}
