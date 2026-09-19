import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  Video,
  Ruler,
  ArrowRight,
  ArrowLeft,
  Check,
  ShieldCheck,
  Upload,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { Aurora } from "@/components/Aurora";
import { useAuth } from "@/hooks/useAuth";
import { saveProfile, uploadToWardrobe } from "@/lib/wardrobe.api";

export const Route = createFileRoute("/_authenticated/avatar-setup")({
  head: () => ({
    meta: [
      { title: "Build Your Avatar — NIVIROBE AI" },
      {
        name: "description",
        content:
          "Record a quick 360° video or describe your measurements — NIVIROBE builds your 3D avatar either way.",
      },
      { property: "og:title", content: "Build Your Avatar — NIVIROBE AI" },
      {
        property: "og:description",
        content: "Choose a 360° video scan or Privacy Mode measurements to generate your 3D model.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AvatarSetup,
});

type Mode = null | "video" | "describe";

function AvatarSetup() {
  const [mode, setMode] = useState<Mode>(null);

  return (
    <div className="relative min-h-screen">
      <Aurora />
      <div className="mx-auto flex max-w-4xl flex-col px-5 py-10">
        <Link to="/" className="flex items-center gap-3">
          <span className="cta flex size-9 items-center justify-center rounded-2xl">
            <Sparkles className="size-4 text-primary-foreground" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">NIVIROBE</span>
        </Link>

        {mode === null && <ModeChooser onPick={setMode} />}
        {mode === "video" && <VideoScan onBack={() => setMode(null)} />}
        {mode === "describe" && <DescribeBody onBack={() => setMode(null)} />}
      </div>
    </div>
  );
}

function ModeChooser({ onPick }: { onPick: (m: Mode) => void }) {
  const options = [
    {
      id: "video" as const,
      icon: Video,
      title: "Record a video of me",
      body: "A slow 360° turn, 10–15 seconds. This gives NIVIROBE the clearest reference for your proportions, posture and visible features.",
      points: ["Best likeness reference", "Natural proportions", "Private upload"],
    },
    {
      id: "describe" as const,
      icon: Ruler,
      title: "Let me describe myself",
      body: "Privacy Mode. Add measurements plus facial and hair details to create a personalized fashion avatar without a camera.",
      points: ["No camera needed", "Adjustable facial details", "Takes about 2 minutes"],
    },
  ];

  return (
    <div className="animate-rise mt-12">
      <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-muted-foreground">
        <Check className="size-3.5 text-primary" /> You&apos;re signed in
      </span>
      <h1 className="font-display mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
        How should we build your 3D model?
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
        Your avatar powers virtual try-on and fit predictions. Pick whichever feels right — you can
        switch or redo this any time from Settings.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {options.map((o) => (
          <button
            key={o.id}
            onClick={() => onPick(o.id)}
            className="glass glass-hover hover:glass-hover-on group rounded-4xl p-6 text-left transition-transform hover:-translate-y-1"
          >
            <span className="cta mb-4 flex size-12 items-center justify-center rounded-2xl">
              <o.icon className="size-5 text-primary-foreground" />
            </span>
            <h2 className="font-display text-lg font-semibold">{o.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.body}</p>
            <ul className="mt-4 space-y-1.5">
              {o.points.map((p) => (
                <li key={p} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Check className="size-3.5 text-primary" /> {p}
                </li>
              ))}
            </ul>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary">
              Continue <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        ))}
      </div>

      <Link
        to="/dashboard"
        className="mt-6 inline-block text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
      >
        Skip for now
      </Link>
    </div>
  );
}

function BackButton({ onBack }: { onBack: () => void }) {
  return (
    <button
      onClick={onBack}
      className="glass mt-8 inline-flex items-center gap-2 self-start rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <ArrowLeft className="size-4" /> Back to options
    </button>
  );
}

function VideoScan({ onBack }: { onBack: () => void }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [video, setVideo] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const file = video?.name ?? null;

  async function generate() {
    if (!user || !video) return;
    setBusy(true);
    try {
      const path = await uploadToWardrobe(user.id, video, "avatar");
      await saveProfile(user.id, {
        avatar_mode: "video",
        avatar_video_path: path,
        onboarded: true,
      });
      toast.success("Scan uploaded — building your avatar");
      navigate({ to: "/try-on" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }


  return (
    <div className="animate-rise">
      <BackButton onBack={onBack} />
      <div className="glass mt-6 rounded-4xl p-5 sm:p-8">
        <h1 className="font-display text-3xl font-semibold">Record your 360° scan</h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Stand 2m from the camera in fitted clothing, then turn slowly for a full rotation.
        </p>

        <label className="glass mt-8 flex cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed border-glass-border px-6 py-14 text-center transition-transform hover:-translate-y-0.5">
          <span className="cta mb-4 flex size-12 items-center justify-center rounded-2xl">
            <Upload className="size-5 text-primary-foreground" />
          </span>
          <span className="text-sm font-medium">
            {file ?? "Upload or record a 10–15s video"}
          </span>
          <span className="mt-1 text-xs text-muted-foreground">MP4 or MOV · up to 200MB</span>
          <input
            type="file"
            accept="video/*"
            className="hidden"
            onChange={(e) => setVideo(e.target.files?.[0] ?? null)}
          />
        </label>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            ["Even lighting", "Avoid backlight and harsh shadows."],
            ["Fitted clothing", "Loose layers hide your real silhouette."],
            ["Full body in frame", "Head to feet, phone at chest height."],
          ].map(([t, b]) => (
            <div key={t} className="glass rounded-3xl p-4">
              <p className="text-sm font-medium">{t}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{b}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="size-4 text-primary" />
          Your scan is stored privately as your avatar reference. You can replace it later.
        </p>

        <button
          onClick={generate}
          className="cta mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5 disabled:opacity-50"
          disabled={!file || busy}
        >
          Generate my avatar <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}

const shapes = ["Hourglass", "Rectangle", "Pear", "Inverted triangle", "Oval", "Athletic"];
const skinTones = ["Fair", "Light", "Medium", "Olive", "Tan", "Deep"];
const faceShapes = ["Oval", "Round", "Heart", "Square", "Long"];
const eyeShapes = ["Almond", "Round", "Hooded", "Upturned"];
const eyeColors = ["Brown", "Dark brown", "Hazel", "Green", "Blue", "Grey"];
const hairStyles = ["Short", "Wavy", "Curly", "Straight", "Bun", "Braids", "Bald"];
const hairColors = ["Black", "Dark brown", "Brown", "Auburn", "Blonde", "Grey"];

const measureFields = [
  { key: "height_cm", label: "Height", ph: "175 cm" },
  { key: "weight_kg", label: "Weight", ph: "68 kg" },
  { key: "chest_cm", label: "Chest", ph: "94 cm" },
  { key: "waist_cm", label: "Waist", ph: "78 cm" },
  { key: "hips_cm", label: "Hips", ph: "98 cm" },
  { key: "shoulder_cm", label: "Shoulders", ph: "45 cm" },
] as const;

function DescribeBody({ onBack }: { onBack: () => void }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [shape, setShape] = useState(shapes[0]);
  const [tone, setTone] = useState(skinTones[2]);
  const [faceShape, setFaceShape] = useState(faceShapes[0]);
  const [eyeShape, setEyeShape] = useState(eyeShapes[0]);
  const [eyeColor, setEyeColor] = useState(eyeColors[0]);
  const [hairStyle, setHairStyle] = useState(hairStyles[0]);
  const [hairColor, setHairColor] = useState(hairColors[0]);
  const [facialFeatures, setFacialFeatures] = useState("");
  const [busy, setBusy] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});

  async function generate() {
    if (!user) return;
    setBusy(true);
    try {
      const numbers = Object.fromEntries(
        measureFields
          .map((f) => [f.key, parseFloat(values[f.key] ?? "")])
          .filter(([, v]) => Number.isFinite(v as number)),
      );
      await saveProfile(user.id, {
        avatar_mode: "describe",
        body_shape: shape,
        skin_tone: tone,
        face_shape: faceShape,
        eye_shape: eyeShape,
        eye_color: eyeColor,
        hair_style: hairStyle,
        hair_color: hairColor,
        facial_features: facialFeatures.trim() || null,
        onboarded: true,
        ...numbers,
      });
      toast.success("Avatar profile saved");
      navigate({ to: "/try-on" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save");
    } finally {
      setBusy(false);
    }
  }


  return (
    <div className="animate-rise">
      <BackButton onBack={onBack} />
      <div className="glass mt-6 rounded-4xl p-5 sm:p-8">
        <h1 className="font-display text-3xl font-semibold">Describe yourself</h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Add your proportions and visible features. Estimates are fine — you can refine them later.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {measureFields.map((f) => (
            <label key={f.key} className="block">
              <span className="text-xs text-muted-foreground">{f.label}</span>
              <input
                inputMode="decimal"
                placeholder={f.ph}
                value={values[f.key] ?? ""}
                onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                className="glass mt-1.5 w-full rounded-2xl px-4 py-3 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
              />
            </label>
          ))}
        </div>

        <p className="mt-8 text-xs text-muted-foreground">Body shape</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {shapes.map((s) => (
            <button
              key={s}
              onClick={() => setShape(s)}
              className={`rounded-full px-4 py-2 text-sm transition-colors ${
                shape === s
                  ? "cta text-primary-foreground"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="mt-8 border-t border-border pt-7">
          <h2 className="font-display text-xl font-semibold">Face and hair</h2>
          <p className="mt-1 text-xs text-muted-foreground">These choices shape your avatar&apos;s visible likeness.</p>
          <ChoiceGroup label="Face shape" values={faceShapes} selected={faceShape} onSelect={setFaceShape} />
          <ChoiceGroup label="Eye shape" values={eyeShapes} selected={eyeShape} onSelect={setEyeShape} />
          <ChoiceGroup label="Eye color" values={eyeColors} selected={eyeColor} onSelect={setEyeColor} />
          <ChoiceGroup label="Hair style" values={hairStyles} selected={hairStyle} onSelect={setHairStyle} />
          <ChoiceGroup label="Hair color" values={hairColors} selected={hairColor} onSelect={setHairColor} />
          <label className="mt-6 block">
            <span className="text-xs text-muted-foreground">Distinctive facial details</span>
            <textarea
              value={facialFeatures}
              onChange={(event) => setFacialFeatures(event.target.value)}
              maxLength={180}
              rows={3}
              placeholder="For example: soft jawline, full brows, small nose, beauty mark near left cheek"
              className="mt-2 w-full resize-none rounded-2xl border border-border bg-background/70 px-4 py-3 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
            />
          </label>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">Skin tone</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {skinTones.map((s) => (
            <button
              key={s}
              onClick={() => setTone(s)}
              className={`rounded-full px-4 py-2 text-sm transition-colors ${
                tone === s
                  ? "cta text-primary-foreground"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <button
          onClick={generate}
          disabled={busy}
          className="cta mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          Generate my avatar <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}

function ChoiceGroup({
  label,
  values,
  selected,
  onSelect,
}: {
  label: string;
  values: string[];
  selected: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div className="mt-5">
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {values.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => onSelect(value)}
            className={`rounded-full px-3.5 py-2 text-xs transition-colors ${
              selected === value ? "cta text-primary-foreground" : "border border-border bg-background/60 text-muted-foreground hover:text-foreground"
            }`}
          >
            {value}
          </button>
        ))}
      </div>
    </div>
  );
}
