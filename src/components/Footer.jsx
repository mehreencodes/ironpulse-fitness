import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { schedule } from "../data/schedule";
import { WHATSAPP_NUMBER, ADDRESS } from "../data/site";

const links = [
  ["Programs", "#programs"],
  ["Plan Finder", "#finder"],
  ["Timings", "#timings"],
  ["Gallery", "#gallery"],
  ["Membership", "#plans"],
];

const heading = "mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-lime";

export default function Footer() {
  const chat = `https://wa.me/${WHATSAPP_NUMBER}`;

  return (
    <>
      <footer className="border-t border-white/10 px-5 pb-24 pt-14">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-lime p-8 text-ink sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="font-heading text-3xl uppercase sm:text-5xl">Ready to start?</h2>
              <p className="mt-2 font-medium">Your first session is free.</p>
            </div>
            <a href="#trial" className="flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-bold text-snow">
              Book Free Trial <ArrowRight size={18} />
            </a>
          </div>

          <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-heading text-3xl uppercase">
                Iron<span className="text-lime">Pulse</span>
              </p>
              <p className="mt-3 max-w-xs text-sm text-muted">
                Strength, cardio and personal training for ladies and gents.
              </p>
            </div>

            <nav aria-label="Footer">
              <h3 className={heading}>Explore</h3>
              <ul className="space-y-2 text-sm">
                {links.map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="text-muted hover:text-lime">{label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className={heading}>Timings</h3>
              {Object.entries(schedule).map(([group, { slots }]) => (
                <div key={group} className="mb-4 text-sm">
                  <p className="font-semibold">{group}</p>
                  {slots.map(([label, hours]) => (
                    <p key={label} className="text-muted">{hours}</p>
                  ))}
                </div>
              ))}
            </div>

            <div>
              <h3 className={heading}>Contact</h3>
              <p className="flex items-center gap-2 text-sm text-muted">
                <MapPin size={16} /> {ADDRESS}
              </p>
              <a href={chat} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-2 text-sm text-muted hover:text-lime">
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <p className="border-t border-white/10 pt-6 text-center text-xs text-muted">
            © {new Date().getFullYear()} IronPulse Fitness · Sample Website for demonstration only
          </p>
        </div>
      </footer>

      <a href={chat} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-lime text-ink shadow-lg ring-4 ring-ink transition hover:scale-110">
        <MessageCircle size={26} />
      </a>
    </>
  );
}