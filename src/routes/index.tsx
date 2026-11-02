import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Shirt,
  Wand2,
  Plane,
  ScanFace,
  BarChart3,
  ArrowRight,
  Check,
  Camera,
  Globe,
} from "lucide-react";
import { Aurora } from "@/components/Aurora";
import wardrobeShowcase from "@/assets/nivirobe-wardrobe-showcase.png.asset.json";
import showcaseAvatar from "@/assets/showcase-avatar.png";
import lookWeekend from "@/assets/look-weekend.png";
import lookWork from "@/assets/look-work.png";
import lookEvening from "@/assets/look-evening.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NIVIROBE — AI Digital Wardrobe & 3D Virtual Try-On" },
      {
        name: "description",
        content:
          "Digitize your wardrobe, build a 3D avatar, and get AI outfit recommendations based on weather, occasion and color theory.",
      },
      { property: "og:title", content: "NIVIROBE — AI Digital Wardrobe & 3D Virtual Try-On" },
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
  { icon: ScanFace, title: "3D Avatar creation" },
  { icon: Shirt, title: "Upload pic for closet" },
  { icon: Wand2, title: "Styled by AI" },
  { icon: Plane, title: "Travel packing" },
  { icon: BarChart3, title: "Closet analytics" },
];

const looks = [
  {
    src: lookWeekend,
    label: "Everyday",
    caption: "Oversized knit · camel trousers",
  },
  {
    src: lookWork,
    label: "Studio",
    caption: "Relaxed blazer · wide beige pants",
  },
  {
    src: lookEvening,
    label: "Evening",
    caption: "Long espresso coat · turtleneck",
  },
];

function HangerMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 md:size-[18px]">
      <path
        d="M12 7.2c0-1.4 1.1-2.5 2.5-2.5S17 5.8 17 7.2c0 1.1-.7 1.9-1.7 2.3L20.5 14c1.1.9.4 2.7-1 2.7h-15c-1.4 0-2.1-1.8-1-2.7l7-5.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Landing() {
  return (
    <div className="relative min-h-screen">
      <Aurora />

      <header className="mx-auto flex max-w-7xl items-center justify-between p-4 md:p-5">
        <div className="flex items-center gap-2.5">
          <span className="cta flex size-8 items-center justify-center rounded-xl md:size-9 md:rounded-2xl">
            <HangerMark />
          </span>
          <span className="font-display text-base font-semibold tracking-tight md:text-lg">NIVIROBE</span>
        </div>
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <a href="#features" className="transition-colors hover:text-foreground">Features</a>
          <a href="#avatar" className="transition-colors hover:text-foreground">Try-On</a>
          <a href="#looks" className="transition-colors hover:text-foreground">Looks</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/auth" className="glass rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:text-primary md:px-4">
            Log in
          </Link>
          <Link
            to="/auth"
            className="cta rounded-full px-3.5 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] md:px-4"
          >
            Sign up
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-12 pt-6 md:gap-10 md:px-5 md:pb-16 md:pt-8 lg:grid-cols-2 lg:pt-16">
        <div className="animate-rise">
          <h1 className="text-gradient mt-2 font-serif text-5xl font-semibold leading-[1.05] sm:text-6xl md:mt-5 md:text-7xl lg:text-8xl">
            Style for every you
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground md:mt-5 md:text-base">
            Scan your clothes and build a lifelike 3D avatar — no more trying on a pile of clothes
            to find the one that works.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
            <Link
              to="/dashboard"
              className="cta group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5 md:px-6 md:py-3.5"
            >
              Create your wardrobe
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/try-on" className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-transform hover:-translate-y-0.5 md:px-6 md:py-3.5">
              See virtual try-on
            </Link>
          </div>
          <p className="mt-4 text-[11px] text-muted-foreground md:mt-6 md:text-xs">
            Free to start · Email sign-up with verification
          </p>
        </div>

        <div className="relative animate-float">
          <div className="overflow-hidden rounded-3xl border border-border bg-secondary/50 md:rounded-4xl">
            <img
              src={wardrobeShowcase.url}
              alt="Digital wardrobe with an avatar and organized clothing"
              width={730}
              height={625}
              className="w-full rounded-3xl object-cover md:rounded-4xl"
            />
          </div>
          <div className="absolute -left-2 bottom-8 hidden w-48 rounded-2xl border border-border bg-card p-3 sm:block md:-left-4 md:bottom-10 md:w-52 md:rounded-3xl md:p-4">
            <p className="text-[11px] text-muted-foreground md:text-xs">Today&apos;s pick · 94% match</p>
            <p className="mt-1 text-xs font-medium md:text-sm">Tank + Cream Trousers + White Sneakers</p>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-12 md:px-5 md:py-16">
        <h2 className="max-w-xl font-serif text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
          Everything your closet has been missing
        </h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 md:mt-10 md:gap-4">
          {features.map((f) => (
            <div key={f.title} className="glass glass-hover hover:glass-hover-on flex items-center gap-3 rounded-2xl p-4 md:rounded-3xl md:p-5">
              <span className="cta flex size-9 shrink-0 items-center justify-center rounded-xl md:size-10 md:rounded-2xl">
                <f.icon className="size-4 text-primary-foreground md:size-[18px]" />
              </span>
              <h3 className="text-sm font-semibold md:text-base">{f.title}</h3>
            </div>
          ))}
        </div>
      </section>

      <section id="avatar" className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:gap-12 md:px-5 md:py-20 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <div className="overflow-hidden rounded-3xl border border-border bg-secondary/50 md:rounded-4xl">
            <img
              src={showcaseAvatar}
              alt="A quiet studio with a clothing rack beside a framed 3D avatar silhouette"
              width={1024}
              height={1024}
              loading="lazy"
              className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-[1.03] md:aspect-[4/5]"
            />
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Virtual try-on</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
            Your closet, mirrored on your avatar
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
            Every piece you add is placed on a 3D you — rotate, zoom, and compare looks before
            touching a single hanger.
          </p>
          <ul className="mt-6 flex flex-col gap-3 text-sm md:mt-8">
            {[
              { icon: Camera, text: "Add pieces from your camera roll in one tap" },
              { icon: Globe, text: "Save finds from your favorite stores by link" },
              { icon: Check, text: "Get dressed for the weather before you step out" },
            ].map((row) => (
              <li key={row.text} className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <row.icon className="size-4" />
                </span>
                {row.text}
              </li>
            ))}
          </ul>
          <Link
            to="/try-on"
            className="cta group mt-7 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5 md:mt-8 md:px-6"
          >
            Step into the mirror
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <section id="looks" className="mx-auto max-w-7xl px-4 py-12 md:px-5 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-xl font-serif text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
            One closet, three moods
          </h2>
          <p className="max-w-sm text-sm text-muted-foreground">
            The same pieces, styled for wherever the day takes you — picked by AI, worn by your avatar first.
          </p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3 md:mt-10 md:gap-5">
          {looks.map((look, i) => (
            <figure key={look.label} className={`group relative overflow-hidden rounded-3xl border border-border bg-secondary/50 md:rounded-4xl ${i === 1 ? "sm:translate-y-6" : ""}`}>
              <img
                src={look.src}
                alt={`${look.label} look: ${look.caption}`}
                width={1024}
                height={1024}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl border border-glass-border bg-glass p-4 backdrop-blur-xl md:inset-x-4 md:bottom-4">
                <p className="text-sm font-semibold">{look.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{look.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-4 pt-16 md:px-5 md:pb-6 md:pt-24">
        <div className="cta relative overflow-hidden rounded-3xl px-6 py-12 text-center text-primary-foreground md:rounded-4xl md:py-16">
          <h2 className="mx-auto max-w-2xl font-serif text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
            Your best-dressed year starts with one upload
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm opacity-80 md:text-base">
            Build your digital closet in minutes — free to start, styled forever.
          </p>
          <Link
            to="/auth"
            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-foreground shadow-lg transition-transform hover:-translate-y-0.5"
          >
            Start your wardrobe
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl px-4 pb-8 pt-10 text-xs text-muted-foreground md:px-5 md:pb-10 md:text-sm">
        © {new Date().getFullYear()} NIVIROBE · Your intelligent fashion companion
      </footer>
    </div>
  );
}
