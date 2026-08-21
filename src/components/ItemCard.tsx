import { Heart } from "lucide-react";
import type { Item } from "@/data/wardrobe";

export function ItemCard({ item }: { item: Item }) {
  return (
    <article className="group relative rounded-3xl border border-border bg-card p-3 transition-transform duration-500 hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary">
        <div
          className="absolute inset-6 rounded-2xl transition-transform duration-700 group-hover:scale-105"
          style={{ background: item.swatch }}
        />
        <button
          className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-background/70 transition-colors hover:bg-background"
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
