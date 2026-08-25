import { Heart, Trash2 } from "lucide-react";
import type { WardrobeItemRow } from "@/lib/database.types";
import { publicUrl } from "@/lib/wardrobe.api";

export function ItemCard({
  item,
  onToggleFavorite,
  onDelete,
}: {
  item: WardrobeItemRow;
  onToggleFavorite?: (item: WardrobeItemRow) => void;
  onDelete?: (item: WardrobeItemRow) => void;
}) {
  const img = publicUrl(item.image_path);

  return (
    <article className="group relative rounded-3xl border border-border bg-card p-3 transition-transform duration-500 hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary">
        {img ? (
          <img
            src={img}
            alt={item.name}
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div
            className="absolute inset-6 rounded-2xl transition-transform duration-700 group-hover:scale-105"
            style={{ background: item.swatch ?? "oklch(0.85 0.02 80)" }}
          />
        )}
        <button
          onClick={() => onToggleFavorite?.(item)}
          className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-background/70 transition-colors hover:bg-background"
          aria-label={item.favorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={item.favorite}
        >
          <Heart
            className={`size-3.5 ${item.favorite ? "fill-primary text-primary" : "text-muted-foreground"}`}
          />
        </button>
        {onDelete && (
          <button
            onClick={() => onDelete(item)}
            className="absolute left-2 top-2 flex size-8 items-center justify-center rounded-full bg-background/70 opacity-0 transition-opacity hover:bg-background group-hover:opacity-100"
            aria-label={`Delete ${item.name}`}
          >
            <Trash2 className="size-3.5 text-muted-foreground" />
          </button>
        )}
      </div>
      <div className="px-1 pb-1 pt-3">
        <p className="truncate text-sm font-medium">{item.name}</p>
        <p className="truncate text-xs text-muted-foreground">
          {[item.brand, item.color].filter(Boolean).join(" · ") || "Untagged"}
        </p>
        <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
          <span className="rounded-full bg-secondary px-2 py-0.5">{item.season ?? item.category}</span>
          <span>Worn {item.worn}×</span>
        </div>
      </div>
    </article>
  );
}
