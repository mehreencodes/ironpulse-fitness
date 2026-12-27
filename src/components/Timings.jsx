import { useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import { schedule } from "../data/schedule";

export default function Timings({ onBook }) {
  const [group, setGroup] = useState("Ladies");
  const { slots, trainers } = schedule[group];

  return (
    <section id="timings" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime">Timings & Trainers</p>
          <h2 className="mt-3 font-heading text-4xl uppercase sm:text-6xl">Train on your schedule</h2>
          <p className="mt-3 text-muted">Separate timings for ladies and gents. Pick a slot and book your free trial.</p>
        </div>

        <div className="flex w-fit shrink-0 rounded-full border border-white/10 bg-card p-1">
          {Object.keys(schedule).map((key) => (
            <button key={key} type="button" aria-pressed={group === key} onClick={() => setGroup(key)}
              className={`rounded-full px-7 py-3 text-sm font-bold transition ${group === key ? "bg-lime text-ink" : "text-muted hover:text-snow"}`}>
              {key}
            </button>
          ))}
        </div>
      </div>

      <div key={group} className="mt-12 grid gap-5 motion-safe:animate-rise lg:grid-cols-5">
        <ul className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-card px-6 lg:col-span-3">
          {slots.map(([label, hours]) => (
            <li key={label} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-xl bg-lime/10 text-lime">
                  <Clock size={20} />
                </span>
                <div>
                  <h3 className="font-semibold">{label}</h3>
                  <p className="text-sm text-muted">{hours}</p>
                </div>
              </div>
              <a href="#trial" onClick={() => onBook({ group, time: label })}
                className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold transition hover:border-lime hover:bg-lime hover:text-ink">
                Book this slot <ArrowRight size={16} />
              </a>
            </li>
          ))}
        </ul>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
          {trainers.map(({ name, role }) => (
            <article key={name} className="relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-2xl border border-white/10 bg-card p-5">
  <img
    src={`/trainers/${name.split(" ")[1].toLowerCase()}.jpg`}
    alt={name}
    loading="lazy"
    className="absolute inset-0 -z-20 size-full object-cover object-top"
  />
  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
  <h3 className="font-heading text-2xl uppercase">{name}</h3>
  <p className="mt-1 text-sm text-lime">{role}</p>
</article>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-muted">Sample timings and trainer names for demo purposes.</p>
    </section>
  );
}