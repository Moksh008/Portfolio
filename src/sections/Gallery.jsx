import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { gallery } from "../constants";

const Chevron = ({ dir }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden="true">
    {dir === "left" ? <path d="m15 18-6-6 6-6" /> : <path d="m9 18 6-6-6-6" />}
  </svg>
);

const Lightbox = ({ items, index, setIndex, close }) => {
  const item = items[index];
  const prev = useCallback(() => setIndex((i) => (i - 1 + items.length) % items.length), [items.length, setIndex]);
  const next = useCallback(() => setIndex((i) => (i + 1) % items.length), [items.length, setIndex]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [close, prev, next]);

  // Portal to <body>: the page wrapper keeps a transform from its entrance
  // animation, which would otherwise trap this fixed overlay inside it.
  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-4 bg-black/90 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <button
        onClick={close}
        aria-label="Close"
        className="absolute p-2 rounded-md cursor-pointer top-4 right-4 bg-white/10 hover:bg-white/20"
      >
        <img src="/assets/close.svg" alt="" className="w-5 h-5" />
      </button>

      {items.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous photo"
            className="absolute p-3 -translate-y-1/2 rounded-full cursor-pointer left-2 md:left-6 top-1/2 bg-white/10 hover:bg-white/20 text-white"
          >
            <Chevron dir="left" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next photo"
            className="absolute p-3 -translate-y-1/2 rounded-full cursor-pointer right-2 md:right-6 top-1/2 bg-white/10 hover:bg-white/20 text-white"
          >
            <Chevron dir="right" />
          </button>
        </>
      )}

      <AnimatePresence mode="wait">
        <motion.figure
          key={item.src}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col items-center max-w-5xl"
          onClick={(e) => e.stopPropagation()}
        >
          <img src={item.src} alt={`${item.title} — Moksh Kulshrestha`} className="max-h-[75vh] max-w-full w-auto rounded-xl shadow-2xl object-contain" />
          <figcaption className="max-w-2xl mt-4 text-center">
            <p className="font-semibold">{item.title}</p>
            {item.caption && <p className="mt-1 text-sm text-neutral-400">{item.caption}</p>}
            <p className="mt-2 text-xs text-neutral-500">
              {[item.category, item.date].filter(Boolean).join(" · ")} · {index + 1} / {items.length}
            </p>
          </figcaption>
        </motion.figure>
      </AnimatePresence>
    </motion.div>,
    document.body
  );
};

const Gallery = () => {
  const [active, setActive] = useState("All");
  const [openIndex, setOpenIndex] = useState(null);

  const categories = useMemo(() => ["All", ...new Set(gallery.map((g) => g.category).filter(Boolean))], []);
  const items = active === "All" ? gallery : gallery.filter((g) => g.category === active);
  const close = useCallback(() => setOpenIndex(null), []);

  return (
    <section className="relative section-spacing">
      <p className="mb-2 text-sm tracking-widest uppercase text-sand">Gallery</p>
      <h1 className="text-heading">Moments &amp; builds</h1>
      <p className="max-w-xl mt-3 subtext">
        Photos of me (Moksh Kulshrestha) at hackathon finales, summits, and the things we built along the way.
      </p>

      <div className="flex flex-wrap gap-2 mt-8" role="tablist" aria-label="Filter photos">
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={`px-4 py-1.5 text-sm rounded-full border cursor-pointer transition-all duration-150 ${
              active === c
                ? "bg-white text-black border-white"
                : "bg-transparent text-white/70 border-white/15 hover:border-white/40 hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* keyed by filter so photos replay their entrance animation on change */}
      <div key={active} className="gap-4 mt-6 columns-1 sm:columns-2 lg:columns-3">
          {items.map((item, i) => (
            <button
              key={item.src}
              style={{ animation: "fadeSlideIn 0.4s ease both", animationDelay: `${Math.min(i * 0.04, 0.3)}s` }}
              onClick={() => setOpenIndex(i)}
              className="relative block w-full mb-4 overflow-hidden text-left border cursor-zoom-in group break-inside-avoid rounded-xl border-white/10 hover:border-white/30"
            >
              <img
                src={item.src}
                alt={`${item.title} — Moksh Kulshrestha`}
                loading="lazy"
                className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-4 transition-opacity duration-300 opacity-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent group-hover:opacity-100 group-focus-visible:opacity-100">
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="text-xs text-neutral-300">{[item.category, item.date].filter(Boolean).join(" · ")}</p>
              </div>
            </button>
          ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && items[openIndex] && (
          <Lightbox items={items} index={openIndex} setIndex={setOpenIndex} close={close} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
