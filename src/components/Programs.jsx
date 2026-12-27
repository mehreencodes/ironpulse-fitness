import { ArrowRight, BarChart3, CalendarDays, Check, Clock } from "lucide-react";
import { programs } from "../data/programs";

export default function Programs({ onBook }) {
  return (
    <section id="programs" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime">Our Programs</p>
          <h2 className="mt-3 font-heading text-4xl uppercase sm:text-6xl">Training built around you</h2>
        </div>
        <p className="max-w-sm text-muted">
          Compare programs, choose what fits your goal and try your first session free.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {programs.map(({ id, title, icon: Icon, for: text, points, level, duration, days }) => (
          <article key={id} className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-card transition hover:border-lime">
            <div className="relative h-48 overflow-hidden">
              <img src={`/programs/${id}.jpg`} alt={`${title} training`} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              <span className="absolute bottom-3 left-5 grid size-11 place-items-center rounded-xl bg-lime text-ink">
                <Icon size={22} />
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-heading text-2xl uppercase">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>

              <ul className="my-5 space-y-2 text-sm">
                {points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <Check size={16} className="text-lime" /> {p}
                  </li>
                ))}
              </ul>

              <div className="mt-auto space-y-2 border-t border-white/10 pt-4 text-xs text-muted">
                <p className="flex items-center gap-2"><BarChart3 size={14} /> {level}</p>
                <p className="flex items-center gap-2"><Clock size={14} /> {duration} per session</p>
                <p className="flex items-center gap-2"><CalendarDays size={14} /> {days}</p>
              </div>

              <a href="#trial" onClick={() => onBook({ program: title })} className="mt-5 flex items-center justify-center gap-2 rounded-full border border-white/20 py-3 text-sm font-bold transition group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                Book Free Trial <ArrowRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-4 text-xs text-muted">Sample program details for demo purposes.</p>
    </section>
  );
}