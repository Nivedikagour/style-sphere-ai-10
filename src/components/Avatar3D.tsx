import feminineAvatar from "@/assets/avatar-feminine.png";
import masculineAvatar from "@/assets/avatar-masculine.png";
import neutralAvatar from "@/assets/avatar-neutral.png";
import type { ProfileRow, WardrobeItemRow } from "@/lib/database.types";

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

function avatarFor(gender: string | null | undefined) {
  const value = gender?.trim().toLowerCase() ?? "";
  if (["woman", "female", "girl", "feminine"].includes(value)) return feminineAvatar;
  if (["man", "male", "boy", "masculine"].includes(value)) return masculineAvatar;
  return neutralAvatar;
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
  const avatar = avatarFor(profile?.gender);
  const selectedColors = Object.entries(garments).filter(
    (entry): entry is [string, string] => typeof entry[1] === "string",
  );

  return (
    <figure
      className={`relative flex h-full w-full items-end justify-center overflow-hidden ${className}`}
      aria-label="Your lifelike personalized fashion avatar"
    >
      <div className="absolute bottom-3 h-7 w-40 rounded-full bg-foreground/10 blur-xl" aria-hidden="true" />
      <img
        src={avatar}
        alt="Lifelike personalized fashion avatar in a refined neutral outfit"
        width={768}
        height={1280}
        className="relative z-[1] h-full w-auto max-w-full object-contain object-bottom"
      />
      {selectedColors.length > 0 && (
        <figcaption className="absolute bottom-3 right-3 z-[2] flex items-center gap-1.5 rounded-full border border-border bg-card/90 px-2.5 py-2 shadow-sm backdrop-blur-md">
          <span className="sr-only">Selected outfit colours</span>
          {selectedColors.map(([slot, color]) => (
            <span
              key={slot}
              className="size-3 rounded-full border border-border"
              style={{ backgroundColor: color }}
              title={slot}
            />
          ))}
        </figcaption>
      )}
    </figure>
  );
}