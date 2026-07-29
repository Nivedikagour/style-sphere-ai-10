import { Heart } from "lucide-react";
import type { Item } from "@/data/wardrobe";

export function ItemCard({ item }: { item: Item }) {
  return (
    <article className="glass glass-hover group relative overflow-hidden rounded-3xl p-3 hover:[&]:glass-hover-on">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-glass-border">
        <div
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
          style={{
            background: `radial-gradient(120% 100% at 30% 10%, color-mix(in oklab, ${item.swatch} 92%, white), color-mix(in oklab, ${item.swatch} 65%, black))`,
          }}
        />
        <div className="absolute inset-x-4 bottom-4 h-10 rounded-full bg-background/10 blur-xl" />
        <button
          className="glass absolute right-2 top-2 flex size-8 items-center justify-center rounded-full"
          aria-label="Favorite"
        >
          <Heart
            className={`size-3.5 ${item.favorite ? "fill-primary text-primary" : "text-muted-foreground"}`}
          />
        </button>
      </div>
      <div className="px-1 pb-1 pt-3">
        <p className="truncate text-sm font-medium">{item.name}</p>
        <p className="text-xs text-muted-foreground">
          {item.brand} · {item.color}
        </p>
        <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
          <span className="rounded-full bg-secondary px-2 py-0.5">{item.season}</span>
          <span>Worn {item.worn}×</span>
        </div>
      </div>
    </article>
  );
}
