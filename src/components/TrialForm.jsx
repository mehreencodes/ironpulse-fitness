import { useState } from "react";
import { Clock, MapPin, Navigation, Send } from "lucide-react";
import { programs } from "../data/programs";
import { schedule } from "../data/schedule";
import { WHATSAPP_NUMBER, ADDRESS } from "../data/site";

const field =
  "mt-2 w-full rounded-xl border border-white/10 bg-ink px-4 py-3.5 text-sm text-snow outline-none [color-scheme:dark] focus:border-lime";
const steps = ["Send your details", "Gym confirms your slot", "Attend your free session"];

function Field({ label, children }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      {children}
    </label>
  );
}

export default function TrialForm({ booking, onChange }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const today = new Date().toLocaleDateString("en-CA");
  const slots = booking.group ? schedule[booking.group].slots : [];
  const hours = slots.find(([label]) => label === booking.time)?.[1];

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = [
      "Hello IronPulse Fitness, I would like to book a free trial.",
      `Name: ${name.trim()}`,
      `Group: ${booking.group}`,
      `Program: ${booking.program}`,
      `Date: ${date}`,
      `Time: ${booking.time} (${hours})`,
      booking.plan && `Interested plan: ${booking.plan} (${booking.billing || "Monthly"})`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const select = (key, placeholder, options, required = true) => (
    <select required={required} value={booking[key] || ""} onChange={(e) => onChange({ [key]: e.target.value })} className={field}>
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );

  return (
    <section id="trial" className="scroll-mt-20 bg-card/50 py-20">
      <div className="mx-auto max-w-7xl px-5">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime">Free Trial</p>
        <h2 className="mt-3 font-heading text-4xl uppercase sm:text-6xl">Book your first session</h2>

        <ol className="mt-6 grid gap-3 sm:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step} className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink p-4 text-sm">
              <span className="grid size-7 place-items-center rounded-full bg-lime font-bold text-ink">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-white/10 bg-card p-6 sm:p-8">
            <Field label="Full name">
              <input required pattern=".*\S.*" autoComplete="name" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Group">{select("group", "Ladies or Gents", Object.keys(schedule))}</Field>
              <Field label="Program">{select("program", "Select program", programs.map((p) => p.title))}</Field>
              <Field label="Preferred date">
                <input type="date" required min={today} value={date} onChange={(e) => setDate(e.target.value)} className={field} />
              </Field>
              <Field label="Preferred time">{select("time", "Select time", ["Morning", "Afternoon", "Evening"])}</Field>
            </div>

            <Field label="Membership plan (optional)">{select("plan", "Not sure yet", ["Basic", "Standard", "Premium"], false)}</Field>

            {hours && (
              <p className="flex items-center gap-2 rounded-xl bg-lime/10 p-3 text-sm">
                <Clock size={16} className="text-lime" /> {booking.group} {booking.time.toLowerCase()} session: {hours}
              </p>
            )}

            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-lime py-4 font-bold text-ink hover:brightness-90">
              Send on WhatsApp <Send size={18} />
            </button>
          </form>

          <div className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-card">
            <iframe title="Gym location map" src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`} loading="lazy" className="min-h-80 w-full flex-1 grayscale invert hue-rotate-180" />
            <div className="flex flex-wrap items-center justify-between gap-4 p-5">
              <p className="flex items-center gap-2 text-sm">
                <MapPin size={18} className="text-lime" /> {ADDRESS} (Sample location)
              </p>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-bold hover:border-lime hover:text-lime">
                <Navigation size={16} /> Get directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}