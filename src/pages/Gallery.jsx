import React, { useEffect, useMemo, useRef, useState } from "react";
import { ABOUT_IMAGES } from "../constants/branding";
import { STORE_MODAL_IMAGES } from "../constants/branding";

const Award1 = import.meta.env.VITE_AWARD1;
const Award2 = import.meta.env.VITE_AWARD2;
const Award3 = import.meta.env.VITE_AWARD3;

const STORE_IMAGES = STORE_MODAL_IMAGES;

const images = [
  { id: 26, image: Award1 },
  { id: 27, image: Award2 },
  { id: 28, image: Award3 },
  { id: 1, image: STORE_IMAGES.Kiosk1 },
  { id: 2, image: STORE_IMAGES.Kiosk2 },
  { id: 3, image: STORE_IMAGES.Kiosk3 },
  { id: 4, image: STORE_IMAGES.Kiosk4 },
  { id: 5, image: STORE_IMAGES.Kiosk5 },
  { id: 6, image: STORE_IMAGES.Kiosk6 },
  { id: 7, image: STORE_IMAGES.Kiosk7 },
  { id: 8, image: STORE_IMAGES.Parlour1 },
  { id: 9, image: STORE_IMAGES.Parlour2 },
  { id: 10, image: STORE_IMAGES.Parlour3 },
  { id: 11, image: STORE_IMAGES.Parlour4 },
  { id: 12, image: STORE_IMAGES.Parlour5 },
  { id: 13, image: STORE_IMAGES.Parlour6 },
  { id: 14, image: STORE_IMAGES.Parlour7 },
  { id: 15, image: STORE_IMAGES.Parlour8 },
  { id: 16, image: STORE_IMAGES.Parlour9 },
  { id: 17, image: STORE_IMAGES.Cafe1 },
  { id: 18, image: STORE_IMAGES.Cafe2 },
  { id: 19, image: STORE_IMAGES.Cafe3 },
  { id: 20, image: STORE_IMAGES.Cafe4 },
  { id: 21, image: STORE_IMAGES.Cafe5 },
  { id: 22, image: STORE_IMAGES.Cafe6 },
  { id: 23, image: STORE_IMAGES.Cafe7 },
  { id: 24, image: STORE_IMAGES.Cafe8 },
  { id: 25, image: STORE_IMAGES.Cafe9 },
];

export default function Gallery() {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const modalRef = useRef(null);

  const total = images.length;

  const openAt = (i) => {
    setIdx(i);
    setOpen(true);
  };

  const close = () => setOpen(false);
  const prev = () => setIdx((i) => (i - 1 + total) % total);
  const next = () => setIdx((i) => (i + 1) % total);

  // lock background scroll while preview is open
  useEffect(() => {
    if (open) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [open]);

  // keyboard shortcuts
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section className="bg-[#f9f7f4] py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* ===== Top Banner with overlay ===== */}
        <div className="relative w-full mb-10 overflow-hidden rounded-3xl shadow-lg">
          <img
            src={STORE_IMAGES.Kiosk5}
            alt="Thanco’s Gallery Banner"
            className="w-full h-[400px] md:h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <h2 className="text-white text-3xl md:text-5xl font-bold tracking-wide uppercase drop-shadow-lg">
              Thanco’s Natural Gallery
            </h2>
          </div>
        </div>

        {/* ===== Responsive Justified Grid ===== */}
        <div
          className="
            grid 
            grid-cols-2 sm:grid-cols-3 md:grid-cols-4 
            gap-4 
            auto-rows-[180px] 
            md:auto-rows-[220px]
            grid-flow-dense
          "
        >
          {images.map((item, i) => (
            <button
              key={item.id ?? i}
              onClick={() => openAt(i)}
              className={`
                group relative overflow-hidden rounded-2xl shadow-md 
                hover:scale-[1.02] transition-transform duration-300 cursor-zoom-in
                ${i % 7 === 0 ? "col-span-2 row-span-2" : ""}
                ${i % 9 === 3 ? "col-span-2" : ""}
                ${i % 10 === 5 ? "row-span-2" : ""}
              `}
              aria-label="Open image preview"
            >
              <img
                src={item.image}
                alt={`gallery-${item.id ?? i}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* subtle hover overlay */}
              <span className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></span>
            </button>
          ))}
        </div>
      </div>

      {/* ===== Lightbox / Preview Modal ===== */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={(e) => {
            // close when clicking backdrop, not the image/content
            if (e.target === e.currentTarget) close();
          }}
          role="dialog"
          aria-modal="true"
        >
          <div ref={modalRef} className="relative w-full h-full flex items-center justify-center p-4">
            {/* Close Button */}
            <button
              onClick={close}
              className="absolute top-4 right-4 md:top-6 md:right-6 rounded-full bg-white/90 hover:bg-white p-2 shadow"
              aria-label="Close preview"
            >
              ✕
            </button>

            {/* Prev / Next */}
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="hidden sm:flex absolute left-3 md:left-6 top-1/2 -translate-y-1/2 rounded-full bg-white/90 hover:bg-white p-2 shadow"
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="hidden sm:flex absolute right-3 md:right-6 top-1/2 -translate-y-1/2 rounded-full bg-white/90 hover:bg-white p-2 shadow"
              aria-label="Next image"
            >
              ›
            </button>

            {/* Image */}
            <img
              src={images[idx].image}
              alt={`preview-${images[idx].id ?? idx}`}
              className="max-h-[90vh] max-w-[95vw] object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/90 text-sm">
              {idx + 1} / {images.length}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
