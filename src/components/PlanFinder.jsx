import { useState } from "react";
import { ArrowRight, Check, Target } from "lucide-react";
import { programs } from "../data/programs";
import { schedule } from "../data/schedule";

const goals = { "Build muscle": "strength", "Lose weight": "weight-loss", "Improve stamina": "cardio", "1-on-1 coaching": "personal" };
const times = ["Morning", "Afternoon", "Evening"];

function Step({ number, title, items, value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-3 flex items-center gap-3 font-semibold">
        <span className="grid size-7 place-items-center rounded-full bg-lime text-xs font-bold text-ink">{number}</span>
        {title}
      </legend>
      <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
        {items.map((item) => (
          <button key={item} type="button" aria-pressed={value === item} onClick={() => onChange(item)}
            className={`rounded-xl border px-5 py-3 text-sm font-semibold transition ${value === item ? "border-lime bg-lime text-ink" : "border-white/15 bg-ink hover:border-lime"}`}>
            {item}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function PlanFinder({ onBook }) {
  const [goal, setGoal] = useState("");
  const [group, setGroup] = useState("");
  const [time, setTime] = useState("");

  const program = programs.find((p) => p.id === goals[goal]);
  const ready = program && group && time;
  const hours = ready && schedule[group].slots.find(([label]) => label === time)[1];
  const plan = program?.id === "personal" ? "Premium" : "Standard";
  const fee = plan === "Premium" ? "9,000" : "5,000";

  return (
    <section id="finder" className="scroll-mt-20 bg-card/50 py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime">Plan Finder</p>
          <h2 className="mt-3 font-heading text-4xl uppercase sm:text-6xl">Find your plan</h2>
          <p className="mt-4 text-muted">Answer three quick questions to see your program, timing and monthly fee.</p>
          <div className="mt-8 space-y-7">
            <Step number="1" title="What is your goal?" items={Object.keys(goals)} value={goal} onChange={setGoal} />
            <Step number="2" title="Which group are you joining?" items={Object.keys(schedule)} value={group} onChange={setGroup} />
            <Step number="3" title="When can you train?" items={times} value={time} onChange={setTime} />
          </div>
        </div>

        <div aria-live="polite" className="flex min-h-96 flex-col justify-center overflow-hidden rounded-3xl border border-white/10 bg-ink">
          {ready ? (
            <div className="motion-safe:animate-rise">
              <img src={`/programs/${program.id}.jpg`} alt="" className="h-48 w-full object-cover" />
              <div className="p-7">
                <p className="text-xs uppercase tracking-widest text-muted">Recommended for you</p>
                <h3 className="mt-2 font-heading text-4xl uppercase text-lime">{program.title}</h3>
                <dl className="mt-5 divide-y divide-white/10 text-sm">
                  {[["Timing", hours], ["Session", program.duration], ["Plan", plan], ["Monthly fee", `From Rs ${fee}`]].map(([k, v]) => (
                    <div key={k} className="flex justify-between py-3">
                      <dt className="text-muted">{k}</dt>
                      <dd className="font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
                <a href="#trial" onClick={() => onBook({ program: program.title, group, time, plan })}
                  className="mt-5 flex items-center justify-center gap-2 rounded-full bg-lime py-4 font-bold text-ink hover:brightness-90">
                  Book Free Trial <ArrowRight size={18} />
                </a>
              </div>
            </div>
          ) : (
           <div className="relative isolate flex min-h-96 flex-1 flex-col justify-end p-8">
  <img
    src="/finder.jpg"
    alt=""
    loading="lazy"
    className="absolute inset-0 -z-20 size-full object-cover"
  />
  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />

  <Target size={36} className="text-lime" />
  <h3 className="mt-4 font-heading text-3xl uppercase">Your recommendation</h3>
  <ul className="mt-4 space-y-2 text-sm text-snow/85">
    {["Matching program", "Exact session timing", "Estimated monthly fee"].map((t) => (
      <li key={t} className="flex gap-2">
        <Check size={18} className="text-lime" /> {t}
      </li>
    ))}
  </ul>
</div>
          )}
        </div>
      </div>
    </section>
  );
}