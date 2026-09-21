import { lazy, Suspense, useEffect, useState } from "react";
import type { ProfileRow, WardrobeItemRow } from "@/lib/database.types";

const AvatarScene3D = lazy(() => import("./AvatarScene3D"));

export type Garments = {
  top?: string | null;
  bottom?: string | null;
  shoes?: string | null;
  outer?: string | null;
  accessory?: string | null;
};

export function slotFor(category: string): keyof Garments | null {
  const value = category.toLowerCase();
  if (value.includes("upper") || value.includes("top") || value.includes("shirt")) return "top";
  if (value.includes("bottom") || value.includes("pant") || value.includes("skirt")) return "bottom";
  if (value.includes("foot") || value.includes("shoe")) return "shoes";
  if (value.includes("outer") || value.includes("jacket") || value.includes("coat")) return "outer";
  if (value.includes("access")) return "accessory";
  return null;
}

export function garmentsFrom(items: WardrobeItemRow[]): Garments {
  const garments: Garments = {};
  for (const item of items) {
    const slot = slotFor(item.category);
    if (slot && !garments[slot]) garments[slot] = item.swatch ?? "oklch(0.8 0.02 80)";
  }
  return garments;
}

export function Avatar3D({
  profile,
  garments = {},
  className = "",
}: {
  profile?: ProfileRow | null;
  garments?: Garments;
  className?: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <figure
      className={`relative h-full w-full overflow-hidden ${className}`}
      aria-label="Interactive 3D fashion avatar"
    >
      {mounted ? (
        <Suspense fallback={<div className="flex h-full items-center justify-center text-xs text-muted-foreground">Preparing 3D view</div>}>
          <AvatarScene3D profile={profile} garments={garments} />
        </Suspense>
      ) : (
        <div className="flex h-full items-center justify-center text-xs text-muted-foreground">Preparing 3D view</div>
      )}
      <figcaption className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-border bg-card/85 px-3 py-1.5 text-[10px] text-muted-foreground backdrop-blur-md">
        Drag to rotate · Pinch to zoom
      </figcaption>
    </figure>
  );
}