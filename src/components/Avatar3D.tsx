import { useId } from "react";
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

const HAIR: Record<string, string> = {
  Black: "oklch(0.2 0.012 55)",
  "Dark brown": "oklch(0.27 0.025 50)",
  Brown: "oklch(0.38 0.04 55)",
  Auburn: "oklch(0.43 0.08 40)",
  Blonde: "oklch(0.74 0.08 80)",
  Grey: "oklch(0.62 0.015 75)",
};

const EYES: Record<string, string> = {
  Brown: "oklch(0.34 0.05 55)",
  "Dark brown": "oklch(0.24 0.025 55)",
  Hazel: "oklch(0.48 0.08 80)",
  Green: "oklch(0.48 0.07 145)",
  Blue: "oklch(0.56 0.08 235)",
  Grey: "oklch(0.56 0.02 235)",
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

function scale(value: number | null | undefined, base: number, spread: number) {
  if (!value || !Number.isFinite(value)) return 1;
  return Math.min(1.18, Math.max(0.84, 1 + (value - base) / spread));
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
  const skin = SKIN[profile?.skin_tone ?? "Medium"] ?? SKIN.Medium;
  const hair = HAIR[profile?.hair_color ?? "Dark brown"] ?? HAIR["Dark brown"];
  const eye = EYES[profile?.eye_color ?? "Brown"] ?? EYES.Brown;
  const faceShape = profile?.face_shape ?? "Oval";
  const hairStyle = profile?.hair_style ?? "Wavy";
  const eyeShape = profile?.eye_shape ?? "Almond";
  const shoulder = 37 * scale(profile?.shoulder_cm, 45, 105);
  const chest = 31 * scale(profile?.chest_cm, 94, 235);
  const waist = 25 * scale(profile?.waist_cm, 78, 220);
  const hips = 33 * scale(profile?.hips_cm, 98, 250);
  const leg = 158 * scale(profile?.height_cm, 172, 760);
  const cx = 110;
  const hipY = 226;
  const ankleY = hipY + leg;
  const faceRx = faceShape === "Round" ? 23 : faceShape === "Square" ? 22 : faceShape === "Long" ? 19 : 21;
  const faceRy = faceShape === "Round" ? 24 : faceShape === "Long" ? 30 : 27;
  const top = garments.top ?? "oklch(0.95 0.012 85)";
  const bottom = garments.bottom ?? "oklch(0.82 0.025 80)";
  const shoes = garments.shoes ?? "oklch(0.94 0.008 85)";
  const gradientId = useId().replace(/:/g, "");
  const skinGradient = `${gradientId}-skin`;
  const topGradient = `${gradientId}-top`;
  const bottomGradient = `${gradientId}-bottom`;
  const groundGradient = `${gradientId}-ground`;
  const softFilter = `${gradientId}-soft`;

  return (
    <svg viewBox="0 0 220 440" className={`h-full w-auto drop-shadow-xl ${className}`} role="img" aria-label="Your personalized fashion avatar wearing the selected outfit">
      <defs>
        <linearGradient id={skinGradient} x1="0" x2="1"><stop stopColor={skin} stopOpacity=".78"/><stop offset=".48" stopColor={skin}/><stop offset="1" stopColor={skin} stopOpacity=".72"/></linearGradient>
        <linearGradient id={topGradient} x1="0" x2="1"><stop stopColor={top} stopOpacity=".78"/><stop offset=".45" stopColor={top}/><stop offset="1" stopColor={top} stopOpacity=".68"/></linearGradient>
        <linearGradient id={bottomGradient} x1="0" x2="1"><stop stopColor={bottom} stopOpacity=".72"/><stop offset=".5" stopColor={bottom}/><stop offset="1" stopColor={bottom} stopOpacity=".66"/></linearGradient>
        <radialGradient id={groundGradient}><stop stopColor="oklch(0.35 0.02 70)" stopOpacity=".26"/><stop offset="1" stopColor="oklch(0.35 0.02 70)" stopOpacity="0"/></radialGradient>
        <filter id={softFilter}><feGaussianBlur stdDeviation="1.8"/></filter>
      </defs>

      <ellipse cx={cx} cy={ankleY + 19} rx="62" ry="12" fill={`url(#${groundGradient})`}/>
      <ellipse cx={cx - 4} cy="77" rx={faceRx + 2} ry={faceRy + 2} fill={hair}/>
      {(hairStyle === "Bun" || hairStyle === "Wavy") && <circle cx={cx + 22} cy="63" r={hairStyle === "Bun" ? 13 : 9} fill={hair}/>} 
      {(hairStyle === "Curly" || hairStyle === "Braids") && <path d={`M${cx - 25} 70 Q${cx - 31} 116 ${cx - 18} 132 M${cx + 25} 70 Q${cx + 31} 116 ${cx + 18} 132`} fill="none" stroke={hair} strokeWidth={hairStyle === "Curly" ? 13 : 6} strokeLinecap="round"/>}
      {hairStyle === "Straight" && <path d={`M${cx - 23} 70 L${cx - 21} 135 M${cx + 23} 70 L${cx + 21} 135`} stroke={hair} strokeWidth="10" strokeLinecap="round"/>}

      <rect x={cx - 8} y="95" width="16" height="27" rx="8" fill={`url(#${skinGradient})`}/>
      <ellipse cx={cx} cy="78" rx={faceRx} ry={faceRy} fill={`url(#${skinGradient})`}/>
      {hairStyle !== "Bald" && <path d={`M${cx - faceRx} 76 Q${cx - 17} 43 ${cx + faceRx} 66 Q${cx + 8} 58 ${cx - faceRx} 76Z`} fill={hair}/>} 
      <path d={`M${cx - 13} 74 q6 ${eyeShape === "Round" ? -4 : -2} 12 0 M${cx + 2} 74 q6 ${eyeShape === "Round" ? -4 : -2} 12 0`} fill="none" stroke="oklch(0.24 0.02 55)" strokeWidth="1.4" strokeLinecap="round"/>
      <circle cx={cx - 7} cy="74" r={eyeShape === "Round" ? 2.1 : 1.7} fill={eye}/><circle cx={cx + 8} cy="74" r={eyeShape === "Round" ? 2.1 : 1.7} fill={eye}/>
      <path d={`M${cx} 77 q-3 8 1 9`} fill="none" stroke="oklch(0.5 0.035 55)" strokeWidth="1" strokeLinecap="round"/>
      <path d={`M${cx - 7} 91 Q${cx} 95 ${cx + 7} 90`} fill="none" stroke="oklch(0.48 0.08 35)" strokeWidth="1.3" strokeLinecap="round"/>
      <ellipse cx={cx - 9} cy="85" rx="6" ry="3" fill="oklch(0.68 0.08 35)" opacity=".14"/><ellipse cx={cx + 10} cy="85" rx="6" ry="3" fill="oklch(0.68 0.08 35)" opacity=".14"/>

      <path d={`M${cx - shoulder} 119 C${cx - shoulder - 12} 162 ${cx - shoulder - 9} 199 ${cx - shoulder + 1} 230`} fill="none" stroke={`url(#${skinGradient})`} strokeWidth="12" strokeLinecap="round"/>
      <path d={`M${cx + shoulder} 119 C${cx + shoulder + 12} 162 ${cx + shoulder + 9} 199 ${cx + shoulder - 1} 230`} fill="none" stroke={`url(#${skinGradient})`} strokeWidth="12" strokeLinecap="round"/>
      <circle cx={cx - shoulder + 1} cy="231" r="6.5" fill={skin}/><circle cx={cx + shoulder - 1} cy="231" r="6.5" fill={skin}/>

      <path d={`M${cx - hips * .58} ${hipY - 12} C${cx - hips * .58} ${hipY + 50} ${cx - 22} ${ankleY - 14} ${cx - 19} ${ankleY} L${cx - 4} ${ankleY} L${cx - 1} ${hipY + 22} L${cx + 2} ${hipY + 22} L${cx + 5} ${ankleY} L${cx + 20} ${ankleY} C${cx + 23} ${ankleY - 14} ${cx + hips * .58} ${hipY + 50} ${cx + hips * .58} ${hipY - 12}Z`} fill={`url(#${bottomGradient})`}/>
      <path d={`M${cx} ${hipY + 18} L${cx} ${ankleY - 4}`} stroke="oklch(0.3 0.02 65)" strokeOpacity=".12"/>
      <path d={`M${cx - shoulder} 118 C${cx - chest} 146 ${cx - waist} 184 ${cx - hips * .54} ${hipY - 7} Q${cx} ${hipY + 2} ${cx + hips * .54} ${hipY - 7} C${cx + waist} 184 ${cx + chest} 146 ${cx + shoulder} 118 Q${cx + 13} 108 ${cx + 8} 108 Q${cx} 122 ${cx - 8} 108 Q${cx - 13} 108 ${cx - shoulder} 118Z`} fill={`url(#${topGradient})`}/>
      <path d={`M${cx - shoulder} 118 Q${cx - shoulder - 8} 141 ${cx - shoulder - 3} 160 L${cx - shoulder + 11} 157 Q${cx - shoulder + 7} 133 ${cx - shoulder + 6} 119Z M${cx + shoulder} 118 Q${cx + shoulder + 8} 141 ${cx + shoulder + 3} 160 L${cx + shoulder - 11} 157 Q${cx + shoulder - 7} 133 ${cx + shoulder - 6} 119Z`} fill={top}/>

      {garments.outer && <g opacity=".96"><path d={`M${cx - shoulder - 3} 116 Q${cx - chest - 8} 170 ${cx - hips * .65} ${hipY + 23} L${cx - 8} ${hipY + 22} L${cx - 7} 111Z`} fill={garments.outer}/><path d={`M${cx + shoulder + 3} 116 Q${cx + chest + 8} 170 ${cx + hips * .65} ${hipY + 23} L${cx + 8} ${hipY + 22} L${cx + 7} 111Z`} fill={garments.outer}/><path d={`M${cx - 8} 112 L${cx} 164 L${cx + 8} 112`} fill="none" stroke="oklch(0.97 0.01 85)" strokeOpacity=".45" strokeWidth="2"/></g>}
      <path d={`M${cx - 21} ${ankleY - 2} h17 v12 h-27 q0-9 10-12Z`} fill={shoes}/><path d={`M${cx + 4} ${ankleY - 2} h17 q10 3 10 12 H${cx + 4}Z`} fill={shoes}/>
      {garments.accessory && <><path d={`M${cx - 18} 104 Q${cx} 128 ${cx + 18} 104`} fill="none" stroke={garments.accessory} strokeWidth="2"/><circle cx={cx} cy="121" r="3" fill={garments.accessory}/></>}
      <path d={`M${cx - 30} 130 Q${cx - 8} 142 ${cx + 27} 128`} fill="none" stroke="oklch(1 0 0)" strokeOpacity=".18" strokeWidth="3" filter={`url(#${softFilter})`}/>
    </svg>
  );
}