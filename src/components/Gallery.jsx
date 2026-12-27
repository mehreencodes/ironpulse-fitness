import { useRef, useState } from "react";
import { ArrowRight, Expand, X } from "lucide-react";

const photos = [
  { file: "weights", title: "Weight training area", type: "Training", span: "col-span-2 row-span-2" },
  { file: "dumbbells", title: "Dumbbell zone", type: "Equipment", span: "" },
  { file: "cardio", title: "Cardio section", type: "Equipment", span: "" },
  { file: "coaching", title: "Personal coaching", type: "Training", span: "col-span-2" },
  { file: "class", title: "Group classes", type: "Classes", span: "col-span-2" },
  { file: "equipment", title: "Strength equipment", type: "Equipment", span: "col-span-2" },
];

const filters = ["All", "Training", "Equipment", "Classes"];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);
  const dialog = useRef(null);
  const shown = photos.filter((p) => filter === "All" || p.type === filter);

  const open = (photo) => {
    setActive(photo);
    dialog.current.showModal();
  };

  return (
    <section id="gallery" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime">Gallery</p>
          <h2 className="mt-3 font-heading text-4xl uppercase sm:text-6xl">Inside the gym</h2>
          <p className="mt-3 text-muted">See the space, equipment and classes before you visit.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${filter === f ? "border-lime bg-lime text-ink" : "border-white/15 hover:border-lime"}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-flow-dense auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] lg:grid-cols-4">
        {shown.map((photo) => (
          <button key={photo.file} type="button" onClick={() => open(photo)}
            className={`group relative overflow-hidden rounded-2xl bg-card text-left ${filter === "All" ? photo.span : "col-span-2 row-span-2"}`}>
            <img src={`/gallery/${photo.file}.jpg`} alt={photo.title} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink to-transparent p-4 pt-10 text-sm font-semibold">
              {photo.title}
              <Expand size={18} className="text-lime" />
            </span>
          </button>
        ))}
      </div>

      <dialog ref={dialog} className="m-auto w-[92vw] max-w-4xl overflow-hidden rounded-2xl bg-card text-snow backdrop:bg-black/90">
        {active && (
          <>
            <img src={`/gallery/${active.file}.jpg`} alt={active.title} className="max-h-[75vh] w-full object-contain" />
            <div className="flex items-center justify-between p-4">
              <p className="font-semibold">{active.title}</p>
              <button type="button" onClick={() => dialog.current.close()} aria-label="Close">
                <X />
              </button>
            </div>
          </>
        )}
      </dialog>

      <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs text-muted">Stock photos for demo purposes.</p>
        <a href="#trial" className="inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3 text-sm font-bold text-ink hover:brightness-90">
          Visit with a free trial <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}