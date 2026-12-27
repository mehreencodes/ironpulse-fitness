import { useState } from "react";
import { ArrowRight, Check, Minus } from "lucide-react";

const plans = [
  { name: "Basic", monthly: 3000, text: "Train on your own" },
  { name: "Standard", monthly: 5000, text: "Train with guidance", popular: true },
  { name: "Premium", monthly: 9000, text: "Train with a personal coach" },
];

// [feature, Basic, Standard, Premium]
const features = [
  ["Gym floor and cardio", true, true, true],
  ["Locker facility", true, true, true],
  ["Group classes", false, true, true],
  ["Monthly progress check", false, true, true],
  ["Personal training", false, false, true],
  ["Custom workout and diet plan", false, false, true],
];

const format = (n) => n.toLocaleString("en-PK");

export default function Plans({ onSelect }) {
  const [billing, setBilling] = useState("Monthly");
  const quarterly = billing === "3 Months";

  return (
    <section id="plans" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime">Membership</p>
        <h2 className="mt-3 font-heading text-4xl uppercase sm:text-6xl">Simple, clear pricing</h2>
        <p className="mt-3 text-muted">Try your first session free before you choose.</p>

        <div className="mt-6 inline-flex rounded-full border border-white/10 bg-card p-1">
          {["Monthly", "3 Months"].map((option) => (
            <button key={option} type="button" aria-pressed={billing === option} onClick={() => setBilling(option)}
              className={`rounded-full px-6 py-2.5 text-sm font-bold ${billing === option ? "bg-lime text-ink" : "text-muted"}`}>
              {option}{option === "3 Months" && " · Save 10%"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map(({ name, monthly, text, popular }, i) => (
          <article key={name} className={`rounded-3xl border p-7 ${popular ? "border-lime bg-lime/5" : "border-white/10 bg-card"}`}>
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-3xl uppercase">{name}</h3>
              {popular && <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">Recommended</span>}
            </div>
            <p className="mt-1 text-sm text-muted">{text}</p>

            <p className="mt-5 font-heading text-5xl">
              Rs {format(quarterly ? monthly * 2.7 : monthly)}
              <span className="font-body text-sm text-muted"> / {quarterly ? "3 months" : "month"}</span>
            </p>

            <a href="#trial" onClick={() => onSelect(name, billing)}
              className={`mt-6 flex items-center justify-center gap-2 rounded-full py-3.5 font-bold ${popular ? "bg-lime text-ink" : "border border-white/25 hover:border-lime hover:text-lime"}`}>
              Choose {name} <ArrowRight size={16} />
            </a>

            <ul className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
              {features.map(([label, ...included]) => (
                <li key={label} className={`flex items-center gap-3 ${included[i] ? "" : "text-muted/50"}`}>
                  {included[i] ? <Check size={17} className="text-lime" /> : <Minus size={17} />}
                  {label}
                  {!included[i] && <span className="sr-only">(not included)</span>}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="mt-4 text-center text-xs text-muted">Sample pricing for demo purposes.</p>
    </section>
  );
}