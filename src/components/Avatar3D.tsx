import type { ProfileRow, WardrobeItemRow } from "@/lib/database.types";

export type Garments = {
  top?: string | null;
  bottom?: string | null;
  shoes?: string | null;
  outer?: string | null;
  accessory?: string | null;
};

const SKIN: Record<string, string> = {
  Fair: "oklch(0.91 0.03 70)",
  Light: "oklch(0.86 0.045 68)",
  Medium: "oklch(0.76 0.06 62)",
  Olive: "oklch(0.68 0.06 80)",
  Tan: "oklch(0.6 0.07 58)",
  Deep: "oklch(0.42 0.05 50)",
};

export function slotFor(category: string): keyof Garments | null {
  const c = category.toLowerCase();
  if (c.includes("upper") || c.includes("top") || c.includes("shirt")) return "top";
  if (c.includes("bottom") || c.includes("pant") || c.includes("skirt")) return "bottom";
  if (c.includes("foot") || c.includes("shoe")) return "shoes";
  if (c.includes("outer") || c.includes("jacket") || c.includes("coat")) return "outer";
  if (c.includes("access")) return "accessory";
  return null;
}

export function garmentsFrom(items: WardrobeItemRow[]): Garments {
  const g: Garments = {};
  for (const it of items) {
    const slot = slotFor(it.category);
    if (slot && !g[slot]) g[slot] = it.swatch ?? "oklch(0.8 0.02 80)";
  }
  return g;
}

function clampScale(value: number | null | undefined, base: number, spread: number) {
  if (!value || !Number.isFinite(value)) return 1;
  return Math.min(1.25, Math.max(0.8, 1 + (value - base) / spread));
}

/**
 * Parametric 3D-style avatar. Proportions come from the user's measurements
 * (video scan or Privacy Mode), garments are layered on top by slot.
 */
export function Avatar3D({
  profile,
  garments = {},
  className = "",
}: {
  profile?: ProfileRow | null;
  garments?: Garments;
  className?: string;
}) {
  const skin = SKIN[profile?.skin_tone ?? "Medium"] ?? SKIN.Medium;

  const shoulder = 34 * clampScale(profile?.shoulder_cm, 45, 90);
  const chest = 30 * clampScale(profile?.chest_cm, 94, 220);
  const waist = 24 * clampScale(profile?.waist_cm, 78, 200);
  const hips = 30 * clampScale(profile?.hips_cm, 98, 220);
  const legLen = 150 * clampScale(profile?.height_cm, 175, 700);

  const hipY = 210;
  const kneeY = hipY + legLen * 0.5;
  const ankleY = hipY + legLen;
  const cx = 100;

  const topColor = garments.top ?? "oklch(0.93 0.012 85)";
  const bottomColor = garments.bottom ?? "oklch(0.72 0.02 260)";
  const shoeColor = garments.shoes ?? "oklch(0.96 0.005 90)";

  return (
    <svg
      viewBox="0 0 200 420"
      className={`h-full w-auto ${className}`}
      role="img"
      aria-label="Your 3D avatar wearing the selected outfit"
    >
      <defs>
        <linearGradient id="av-skin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={skin} stopOpacity="0.85" />
          <stop offset="45%" stopColor={skin} />
          <stop offset="100%" stopColor={skin} stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="av-top" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={topColor} stopOpacity="0.82" />
          <stop offset="50%" stopColor={topColor} />
          <stop offset="100%" stopColor={topColor} stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id="av-bottom" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={bottomColor} stopOpacity="0.82" />
          <stop offset="50%" stopColor={bottomColor} />
          <stop offset="100%" stopColor={bottomColor} stopOpacity="0.72" />
        </linearGradient>
        <radialGradient id="av-shadow">
          <stop offset="0%" stopColor="oklch(0.35 0.02 70)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="oklch(0.35 0.02 70)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ground shadow */}
      <ellipse cx={cx} cy={ankleY + 24} rx={52} ry={11} fill="url(#av-shadow)" />

      {/* legs (skin) */}
      <path
        d={`M${cx - hips * 0.55} ${hipY} C ${cx - hips * 0.5} ${kneeY}, ${cx - 16} ${kneeY}, ${cx - 15} ${ankleY} L ${cx - 4} ${ankleY} L ${cx - 3} ${kneeY} L ${cx + 3} ${kneeY} L ${cx + 4} ${ankleY} L ${cx + 15} ${ankleY} C ${cx + 16} ${kneeY}, ${cx + hips * 0.5} ${kneeY}, ${cx + hips * 0.55} ${hipY} Z`}
        fill="url(#av-skin)"
      />

      {/* neck + head */}
      <rect x={cx - 7} y={78} width={14} height={22} rx={7} fill={skin} />
      <ellipse cx={cx} cy={62} rx={21} ry={25} fill="url(#av-skin)" />
      <path d={`M${cx - 22} 58 C ${cx - 20} 30, ${cx + 20} 30, ${cx + 22} 58 C ${cx + 14} 44, ${cx - 14} 44, ${cx - 22} 58 Z`} fill="oklch(0.32 0.02 60)" opacity="0.85" />

      {/* arms */}
      <path
        d={`M${cx - shoulder} 104 C ${cx - shoulder - 8} 150, ${cx - shoulder - 6} 180, ${cx - shoulder + 2} 205`}
        stroke={skin}
        strokeWidth="13"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M${cx + shoulder} 104 C ${cx + shoulder + 8} 150, ${cx + shoulder + 6} 180, ${cx + shoulder - 2} 205`}
        stroke={skin}
        strokeWidth="13"
        strokeLinecap="round"
        fill="none"
      />

      {/* bottom garment */}
      <path
        d={`M${cx - hips * 0.6} ${hipY - 14} L ${cx + hips * 0.6} ${hipY - 14} C ${cx + hips * 0.55} ${kneeY + 20}, ${cx + 20} ${ankleY - 6}, ${cx + 18} ${ankleY - 2} L ${cx + 3} ${ankleY - 2} L ${cx + 2} ${kneeY} L ${cx - 2} ${kneeY} L ${cx - 3} ${ankleY - 2} L ${cx - 18} ${ankleY - 2} C ${cx - 20} ${ankleY - 6}, ${cx - hips * 0.55} ${kneeY + 20}, ${cx - hips * 0.6} ${hipY - 14} Z`}
        fill="url(#av-bottom)"
      />

      {/* top garment */}
      <path
        d={`M${cx - shoulder} 104 C ${cx - chest} 140, ${cx - waist} 170, ${cx - waist * 0.95} ${hipY - 6} L ${cx + waist * 0.95} ${hipY - 6} C ${cx + waist} 170, ${cx + chest} 140, ${cx + shoulder} 104 C ${cx + 14} 94, ${cx - 14} 94, ${cx - shoulder} 104 Z`}
        fill="url(#av-top)"
      />
      {/* sleeves */}
      <path
        d={`M${cx - shoulder} 104 C ${cx - shoulder - 10} 128, ${cx - shoulder - 8} 140, ${cx - shoulder - 4} 150 L ${cx - shoulder + 10} 146 C ${cx - shoulder + 6} 130, ${cx - shoulder + 6} 116, ${cx - shoulder + 6} 106 Z`}
        fill={topColor}
        opacity="0.92"
      />
      <path
        d={`M${cx + shoulder} 104 C ${cx + shoulder + 10} 128, ${cx + shoulder + 8} 140, ${cx + shoulder + 4} 150 L ${cx + shoulder - 10} 146 C ${cx + shoulder - 6} 130, ${cx + shoulder - 6} 116, ${cx + shoulder - 6} 106 Z`}
        fill={topColor}
        opacity="0.92"
      />

      {/* outer layer */}
      {garments.outer && (
        <>
          <path
            d={`M${cx - shoulder - 3} 103 C ${cx - chest - 6} 145, ${cx - waist - 6} 180, ${cx - waist - 4} ${hipY + 6} L ${cx - 8} ${hipY + 6} L ${cx - 8} 100 Z`}
            fill={garments.outer}
            opacity="0.95"
          />
          <path
            d={`M${cx + shoulder + 3} 103 C ${cx + chest + 6} 145, ${cx + waist + 6} 180, ${cx + waist + 4} ${hipY + 6} L ${cx + 8} ${hipY + 6} L ${cx + 8} 100 Z`}
            fill={garments.outer}
            opacity="0.95"
          />
        </>
      )}

      {/* shoes */}
      <path d={`M${cx - 20} ${ankleY - 2} h16 v12 h-22 a4 4 0 0 1 -1 -8 Z`} fill={shoeColor} />
      <path d={`M${cx + 4} ${ankleY - 2} h16 l6 4 a4 4 0 0 1 -1 8 h-21 Z`} fill={shoeColor} />

      {/* accessory */}
      {garments.accessory && (
        <circle cx={cx} cy={100} r={9} fill="none" stroke={garments.accessory} strokeWidth="3" />
      )}
    </svg>
  );
}
