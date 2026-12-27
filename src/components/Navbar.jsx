import { useEffect, useState } from "react";
import { Clock, Dumbbell, MapPin, Menu, MessageCircle, Search, X } from "lucide-react";
import { ADDRESS, WHATSAPP_NUMBER } from "../data/site";

const links = [
  { label: "Programs", href: "#programs" },
  { label: "Plan Finder", href: "#finder" },
  { label: "Timings", href: "#timings" },
  { label: "Gallery", href: "#gallery" },
  { label: "Membership", href: "#plans" },
];

const searchItems = [
  { label: "Membership fees", href: "#plans", words: "price cost monthly package plan" },
  { label: "Ladies & gents timings", href: "#timings", words: "hours schedule female male" },
  { label: "Trainers", href: "#timings", words: "coach" },
  { label: "Training programs", href: "#programs", words: "strength weight loss cardio personal" },
  { label: "Find my plan", href: "#finder", words: "goal muscle stamina" },
  { label: "Gym photos", href: "#gallery", words: "gallery equipment" },
  { label: "Book free trial", href: "#trial", words: "contact location address join" },
];

export default function Navbar() {
  const [panel, setPanel] = useState(null); // "menu" | "search" | null
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onKey = (e) => e.key === "Escape" && setPanel(null);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const close = () => {
    setPanel(null);
    setQuery("");
  };
  const toggle = (name) => setPanel((p) => (p === name ? null : name));
  const results = searchItems.filter((i) =>
    `${i.label} ${i.words}`.toLowerCase().includes(query.trim().toLowerCase())
  );
  const goFirst = (e) => {
    if (e.key !== "Enter" || !results[0]) return;
    document.querySelector(results[0].href)?.scrollIntoView();
    close();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
 {!scrolled && (
  <div className="bg-lime text-ink">
    <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-5 text-[11px] font-semibold sm:text-xs">
      <div className="flex gap-6">
        <span className="flex items-center gap-2">
          <Clock size={14} /> 6 AM – 11 PM
        </span>
        <span className="hidden items-center gap-2 sm:flex">
          <MapPin size={14} /> {ADDRESS}
        </span>
      </div>
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2"
      >
        <MessageCircle size={14} /> WhatsApp Us
      </a>
    </div>
  </div>
)}

      <div className="border-b border-white/10 bg-ink/90 backdrop-blur-lg">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
          <a href="#home" onClick={close} className="flex items-center gap-2">
            <span className="grid size-10 place-items-center rounded-lg bg-lime text-ink">
              <Dumbbell size={22} />
            </span>
            <span>
              <span className="block font-heading text-2xl uppercase leading-none tracking-wide">
                Iron<span className="text-lime">Pulse</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted">Sample Website</span>
            </span>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={close} className="text-sm font-semibold text-snow transition hover:text-lime">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <button type="button" onClick={() => toggle("search")} aria-label="Search" aria-expanded={panel === "search"} className="grid size-11 place-items-center rounded-full border border-white/20 transition hover:border-lime hover:text-lime">
              <Search size={18} />
            </button>
            <a href="#trial" onClick={close} className="hidden rounded-full bg-lime px-6 py-3 text-sm font-bold text-ink hover:brightness-90 sm:block">
              Book Free Trial
            </a>
            <button type="button" onClick={() => toggle("menu")} aria-label="Menu" aria-expanded={panel === "menu"} className="lg:hidden">
              {panel === "menu" ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>

        {panel === "search" && (
          <div className="mx-auto max-w-xl px-5 pb-5">
            <input
              autoFocus
              aria-label="Search the website"
              placeholder="Search fees, timings, programs..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={goFirst}
              className="w-full rounded-xl border border-white/15 bg-card px-4 py-3 text-sm outline-none focus:border-lime"
            />
            <ul className="mt-2 max-h-64 overflow-y-auto">
              {results.map((r) => (
                <li key={r.label}>
                  <a href={r.href} onClick={close} className="block rounded-lg px-4 py-3 text-sm hover:bg-card hover:text-lime">
                    {r.label}
                  </a>
                </li>
              ))}
              {!results.length && <li className="px-4 py-3 text-sm text-muted">No results found.</li>}
            </ul>
          </div>
        )}

        {panel === "menu" && (
          <div className="px-5 pb-6 lg:hidden">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={close} className="block py-3 hover:text-lime">
                {l.label}
              </a>
            ))}
            <a href="#trial" onClick={close} className="mt-3 block rounded-full bg-lime py-3 text-center font-bold text-ink">
              Book Free Trial
            </a>
          </div>
        )}
      </div>
    </header>
  );
}