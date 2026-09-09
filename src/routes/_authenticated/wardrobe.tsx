import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Upload, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/AppShell";
import { ItemCard } from "@/components/ItemCard";
import { categories, itemCategories, seasons, swatches } from "@/data/wardrobe";
import { useItems, useWardrobeMutations } from "@/hooks/useWardrobe";
import { useAuth } from "@/hooks/useAuth";
import { uploadToWardrobe } from "@/lib/wardrobe.api";

export const Route = createFileRoute("/_authenticated/wardrobe")({
  head: () => ({
    meta: [
      { title: "My Wardrobe — NIVIROBE AI" },
      { name: "description", content: "Every piece you own, tagged with color, season and wear count." },
      { property: "og:title", content: "My Wardrobe — NIVIROBE AI" },
      { property: "og:description", content: "Browse your digitized closet by category, season and color." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Wardrobe,
});

function Wardrobe() {
  const [active, setActive] = useState<string>("All");
  const [adding, setAdding] = useState(false);
  const { data: items, isLoading } = useItems();
  const { setFavorite, removeItem } = useWardrobeMutations();

  const list = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <AppShell
      title="My Wardrobe"
      subtitle={items.length ? `${items.length} piece${items.length === 1 ? "" : "s"} digitized` : "Your closet is empty — add your first piece"}
    >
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
        <button
          onClick={() => setAdding(true)}
          className="glass ml-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm"
        >
          <Plus className="size-4" /> Add piece
        </button>
      </div>

      {isLoading ? (
        <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> Loading your wardrobe…
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <button
            onClick={() => setAdding(true)}
            className="glass glass-hover hover:glass-hover-on flex min-h-64 flex-col items-center justify-center gap-3 rounded-3xl p-6 text-center"
          >
            <span className="cta flex size-12 items-center justify-center rounded-2xl">
              <Upload className="size-5 text-primary-foreground" />
            </span>
            <span className="text-sm font-medium">Upload clothing</span>
            <span className="text-xs text-muted-foreground">
              Add a photo, pick the category and colour — it appears on your avatar instantly.
            </span>
          </button>
          {list.map((i) => (
            <ItemCard
              key={i.id}
              item={i}
              onToggleFavorite={(it) => setFavorite.mutate({ id: it.id, favorite: !it.favorite })}
              onDelete={(it) => removeItem.mutate(it.id)}
            />
          ))}
        </div>
      )}

      {adding && <AddItemSheet onClose={() => setAdding(false)} />}
    </AppShell>
  );
}

function AddItemSheet({ onClose }: { onClose: () => void }) {
  const { user } = useAuth();
  const { addItem } = useWardrobeMutations();
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState<string>(itemCategories[0]);
  const [season, setSeason] = useState<string>(seasons[0]);
  const [swatch, setSwatch] = useState(swatches[0]);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  async function save() {
    if (!user || !name.trim()) return;
    setBusy(true);
    try {
      const image_path = file ? await uploadToWardrobe(user.id, file, "items") : null;
      await addItem.mutateAsync({
        name: name.trim(),
        brand: brand.trim() || null,
        category,
        season,
        color: swatch.name,
        swatch: swatch.value,
        image_path,
      });
      toast.success("Added to your wardrobe");
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/20 p-3 backdrop-blur-sm sm:items-center">
      <div className="glass max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Add a piece</h2>
          <button onClick={onClose} aria-label="Close" className="text-muted-foreground">
            <X className="size-5" />
          </button>
        </div>

        <label className="mt-5 block">
          <span className="text-xs text-muted-foreground">Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Oversized boxy tee"
            className="glass mt-1.5 w-full rounded-2xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </label>
        <label className="mt-3 block">
          <span className="text-xs text-muted-foreground">Brand (optional)</span>
          <input
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="glass mt-1.5 w-full rounded-2xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </label>

        <p className="mt-4 text-xs text-muted-foreground">Category</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {itemCategories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-3.5 py-2 text-xs ${category === c ? "cta text-primary-foreground" : "glass text-muted-foreground"}`}
            >
              {c}
            </button>
          ))}
        </div>

        <p className="mt-4 text-xs text-muted-foreground">Season</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {seasons.map((s) => (
            <button
              key={s}
              onClick={() => setSeason(s)}
              className={`rounded-full px-3.5 py-2 text-xs ${season === s ? "cta text-primary-foreground" : "glass text-muted-foreground"}`}
            >
              {s}
            </button>
          ))}
        </div>

        <p className="mt-4 text-xs text-muted-foreground">Colour · {swatch.name}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {swatches.map((s) => (
            <button
              key={s.name}
              onClick={() => setSwatch(s)}
              aria-label={s.name}
              className={`size-8 rounded-full border transition-transform ${swatch.name === s.name ? "scale-110 border-foreground/40" : "border-border"}`}
              style={{ background: s.value }}
            />
          ))}
        </div>

        <label className="glass mt-5 flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-sm text-muted-foreground">
          <Upload className="size-4" />
          {file?.name ?? "Add a photo (optional)"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </label>

        <button
          onClick={save}
          disabled={busy || !name.trim()}
          className="cta mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground disabled:opacity-50"
        >
          {busy && <Loader2 className="size-4 animate-spin" />} Save to wardrobe
        </button>
      </div>
    </div>
  );
}
