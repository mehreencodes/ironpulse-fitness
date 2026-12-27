import { ArrowRight, Check } from "lucide-react";

const perks = ["Goal-based programs", "Ladies & gents timings", "Free trial session"];

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-svh items-end overflow-hidden">
      <picture>
        <source media="(max-width: 767px)" srcSet="/hero-mobile.jpg" />
        <img
          src="/hero.jpg"
          alt="Athletes training in a gym"
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
      </picture>

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/10 md:bg-gradient-to-r md:from-ink md:via-ink/50 md:to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-8 pt-36 motion-safe:animate-rise">
        <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-lime">
          <span className="h-px w-10 bg-lime" />
          IronPulse Fitness
        </p>

        <h1 className="font-heading text-6xl uppercase leading-[1.05] sm:text-8xl lg:text-[5.5rem]">
          Stronger
          <br />
          Starts <span className="text-lime">Today</span>
        </h1>

        <p className="mt-4 max-w-md text-base leading-relaxed text-snow/85 sm:text-lg">
          Check timings and monthly fees, find your program and book a free trial.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="#trial"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-lime px-8 py-4 font-bold text-ink transition hover:brightness-90"
          >
            Book Free Trial
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </a>
          <a
            href="#plans"
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-4 font-semibold backdrop-blur transition hover:border-lime hover:text-lime"
          >
            View Monthly Fees
          </a>
        </div>

        <ul className="mt-6 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
          {perks.map((perk) => (
            <li key={perk} className="flex items-center gap-3 text-sm text-snow/85">
              <Check size={18} className="text-lime" />
              {perk}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}