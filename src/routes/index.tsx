import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Shirt, Wand2, Plane, ScanFace, MessageCircle, ArrowRight } from "lucide-react";
import { Aurora } from "@/components/Aurora";
import heroAvatar from "@/assets/hero-avatar.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aurea — AI Digital Wardrobe & 3D Virtual Try-On" },
      {
        name: "description",
        content:
          "Digitize your wardrobe, build a 3D avatar, and get AI outfit recommendations based on weather, occasion and color theory.",
      },
      { property: "og:title", content: "Aurea — AI Digital Wardrobe & 3D Virtual Try-On" },
      {
        property: "og:description",
        content:
          "Your intelligent fashion companion: digital closet, avatar try-on, and AI styling built for Gen Z.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: ScanFace, title: "3D Avatar", body: "A 360° scan builds a realistic avatar — or go Privacy Mode with measurements only." },
  { icon: Shirt, title: "Auto-Tagged Closet", body: "Upload a photo; AI removes the background and extracts color, fabric, pattern and fit." },
  { icon: Wand2, title: "Styled by AI", body: "Outfits picked from clothes you already own, using weather, occasion and color theory." },
  { icon: Plane, title: "Travel Packing", body: "Five days in Paris, 18°C and rain — your suitcase gets packed automatically." },
  { icon: MessageCircle, title: "Chat Stylist", body: "“Does this shirt match these jeans?” Ask anything, get answers from your wardrobe." },
  { icon: Sparkles, title: "Closet Analytics", body: "Cost per wear, unused pieces, color diversity and a live style score." },
];

function Landing() {
  return (
    <div className="relative min-h-screen">
      <Aurora />

      <header className="mx-auto flex max-w-7xl items-center justify-between p-5">
        <div className="flex items-center gap-3">
          <span className="cta flex size-9 items-center justify-center rounded-2xl">
            <Sparkles className="size-4 text-primary-foreground" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">Aurea</span>
        </div>
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <a href="#features" className="transition-colors hover:text-foreground">Features</a>
          <a href="#how" className="transition-colors hover:text-foreground">How it works</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/avatar-setup" className="glass rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-primary">
            Log in
          </Link>
          <Link
            to="/avatar-setup"
            className="cta rounded-full px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)]"
          >
            Sign up
          </Link>

        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-8 lg:grid-cols-2 lg:pt-16">
        <div className="animate-rise">
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-muted-foreground">
            <Sparkles className="size-3.5 text-primary" />
            Gemini-powered fashion intelligence
          </span>
          <h1 className="text-gradient mt-5 text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            Create Your Digital Wardrobe
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
            Scan your clothes, build a lifelike 3D avatar, and let AI style every outfit — no more
            trying on a pile of clothes to find the one that works.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/dashboard"
              className="cta group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
            >
              Create your wardrobe
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/try-on" className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-transform hover:-translate-y-0.5">
              See virtual try-on
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Continue with Google", "Continue with Apple"].map((p) => (
              <Link key={p} to="/avatar-setup" className="glass rounded-full px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                {p}
              </Link>
            ))}
          </div>

        </div>

        <div className="relative animate-float">
          <div className="glass overflow-hidden rounded-4xl p-3">
            <img
              src={heroAvatar}
              alt="Translucent 3D avatar surrounded by floating garments"
              width={1200}
              height={1408}
              className="w-full rounded-3xl object-cover"
            />
          </div>
          <div className="glass absolute -left-4 bottom-10 hidden w-52 rounded-3xl p-4 sm:block">
            <p className="text-xs text-muted-foreground">Today&apos;s pick · 94% match</p>
            <p className="mt-1 text-sm font-medium">Tank + Cream Trousers + White Sneakers</p>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-5 py-16">
        <h2 className="max-w-xl text-3xl font-semibold sm:text-4xl">
          Everything your closet has been missing
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="glass glass-hover hover:glass-hover-on rounded-3xl p-6">
              <span className="cta mb-4 flex size-11 items-center justify-center rounded-2xl">
                <f.icon className="size-5 text-primary-foreground" />
              </span>
              <h3 className="text-base font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl px-5 pb-24">
        <div className="glass rounded-4xl p-8 sm:p-12">
          <h2 className="text-3xl font-semibold sm:text-4xl">Three steps to a smarter closet</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              ["01", "Set up your profile", "Measurements, skin tone, styles you love and colors you avoid."],
              ["02", "Build your avatar", "A 360° scan, or Privacy Mode with a generic face and your real proportions."],
              ["03", "Upload & wear", "Every piece is auto-tagged, every outfit is remembered and restyled."],
            ].map(([n, t, b]) => (
              <div key={n}>
                <span className="text-gradient font-display text-4xl font-semibold">{n}</span>
                <h3 className="mt-3 text-base font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b}</p>
              </div>
            ))}
          </div>
          <Link
            to="/dashboard"
            className="cta mt-10 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground"
          >
            Enter the dashboard <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl px-5 pb-10 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Aurea · Your intelligent fashion companion
      </footer>
    </div>
  );
}
