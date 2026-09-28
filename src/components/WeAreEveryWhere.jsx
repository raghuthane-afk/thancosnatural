import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlay, FaVolumeUp, FaVolumeMute, FaTimes } from "react-icons/fa";

// TIP: Spaces in filenames are fine, but safer if you rename to hyphen-case.
// This code will still work (uses encodeURI for src).

const reels = [
  {
    id: "r1",
    src: "/assets/videos/Nagavara video.mp4",
    poster: "/assets/reels/reel1.jpg",
    caption: "Frazer Town Park — Since 1977",
    tag: "Bengaluru",
  },
  {
    id: "r2",
    src: "/assets/videos/Thancos Video 2.mp4",
    poster: "/assets/reels/reel2.jpg",
    caption: "Thanco’s Moments — Tender Coconut 💚",
    tag: "In-store",
  },
  {
    id: "r3",
    src: "/assets/videos/Thancos Video 3.mp4",
    poster: "/assets/reels/reel3.jpg",
    caption: "Independence Day Scoop 🇮🇳",
    tag: "Festive",
  },
  {
    id: "r4",
    src: "/assets/videos/Thancos Video 4.mp4",
    poster: "/assets/reels/reel3.jpg",
    caption: "Independence Day Scoop 🇮🇳",
    tag: "Festive",
  },
];

// Pre-sanitize src to handle spaces
const safeReels = reels.map((r) => ({ ...r, src: encodeURI(r.src) }));

export default function ReelsEverywhere() {
  const [active, setActive] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);
  const isTouch = typeof window !== "undefined" && matchMedia("(pointer: coarse)").matches;

  const snapRef = useRef(null);

  // Pause / play on visibility
  const videoRefs = useRef({});
  const setVideoRef = useCallback((id, el) => {
    if (!el) return;
    videoRefs.current[id] = el;
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (!video) return;
          if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: [0, 0.6, 1] }
    );

    const vids = document.querySelectorAll("video[data-observe='1']");
    vids.forEach((v) => observer.observe(v));
    return () => observer.disconnect();
  }, []);

  // Global Esc for modal
  useEffect(() => {
    const onKey = (e) => {
      if (!showModal) return;
      if (e.key === "Escape") setShowModal(false);
      if (e.key === "ArrowRight") setModalIndex((i) => (i + 1) % safeReels.length);
      if (e.key === "ArrowLeft") setModalIndex((i) => (i - 1 + safeReels.length) % safeReels.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showModal]);

  // Lock background scroll when modal is open
  useEffect(() => {
    if (showModal) {
      const prev = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";
      return () => (document.documentElement.style.overflow = prev);
    }
  }, [showModal]);

  // Mobile: sync active index with scroll
  useEffect(() => {
    if (!isTouch) return;
    const el = snapRef.current;
    if (!el) return;
    const handler = () => {
      const idx = Math.round(el.scrollTop / el.clientHeight);
      if (idx >= 0 && idx < el.children.length) setActive(idx);
    };
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, [isTouch]);

  const openModal = (i) => {
    setModalIndex(i);
    setShowModal(true);
    // pause all background videos
    Object.values(videoRefs.current).forEach((v) => v?.pause?.());
  };

  return (
    <section className="relative w-full bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">We’re Everywhere</h2>
            <p className="text-white/70 mt-1">Real moments from stores, streets, and celebrations.</p>
          </div>
          <span className="hidden md:inline text-xs text-white/50">Hover to preview • Click to expand</span>
          <span className="md:hidden text-xs text-white/50">Swipe / scroll for next</span>
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid grid-cols-12 gap-3">
          {safeReels.map((r, i) => (
            <motion.div
              key={r.id}
              layout
              whileHover={{ scale: 1.02 }}
              className="col-span-12 sm:col-span-6 lg:col-span-4 xl:col-span-3 relative aspect-[9/16] overflow-hidden rounded-2xl bg-zinc-900 group shadow-lg"
            >
              <video
                data-observe="1"
                ref={(el) => setVideoRef(r.id, el)}
                src={r.src}
                poster={r.poster}
                muted
                playsInline
                loop
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-3 flex items-end justify-between">
                <div>
                  <p className="text-sm font-medium drop-shadow">{r.caption}</p>
                  <span className="text-[10px] text-white/70">{r.tag}</span>
                </div>
                <button
                  onClick={() => openModal(i)}
                  className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-1 text-xs backdrop-blur hover:bg-white/25"
                >
                  <FaPlay size={14} /> Watch
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile reels */}
        <div ref={snapRef} className="md:hidden h-[80vh] snap-y snap-mandatory overflow-y-scroll rounded-2xl space-y-3">
          {safeReels.map((r) => (
            <div key={r.id} className="relative snap-start h-[80vh] overflow-hidden rounded-2xl bg-zinc-900">
              <video
                data-observe="1"
                ref={(el) => setVideoRef(r.id, el)}
                src={r.src}
                poster={r.poster}
                muted
                playsInline
                loop
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 via-black/10 to-transparent">
                <p className="text-sm font-medium">{r.caption}</p>
                <span className="text-[10px] text-white/70">{r.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-3 md:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)} // backdrop closes
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Reels player"
              className="relative w-full max-w-[480px] rounded-2xl bg-black shadow-2xl overflow-hidden"
              style={{
                // Use dynamic viewport height (more reliable on mobile)
                height: "min(92vh, 100dvh - 2rem)",
                // ensure 9:16 feel while still respecting small screens
                aspectRatio: "9 / 16",
                // safe-area padding on iOS notches
                paddingTop: "env(safe-area-inset-top)",
                paddingBottom: "env(safe-area-inset-bottom)",
              }}
              initial={{ scale: 0.96, y: 10, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
              onClick={(e) => e.stopPropagation()} // don't close when clicking inside
            >
              <ModalPlayer
                index={modalIndex}
                setIndex={setModalIndex}
                onClose={() => setShowModal(false)}
              />

              {/* Always-visible Close button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-2 right-2 md:top-3 md:right-3 inline-flex items-center justify-center rounded-full bg-black/70 hover:bg-black/90 text-white p-3 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                aria-label="Close"
              >
                <FaTimes size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ModalPlayer({ index, setIndex, onClose }) {
  const [muted, setMuted] = useState(false);
  const [ready, setReady] = useState(false);
  const vRef = useRef(null);

  useEffect(() => {
    const v = vRef.current;
    if (!v) return;
    setReady(false);
    v.currentTime = 0;
    v.play().catch(() => {});
  }, [index]);

  const prev = () => setIndex((i) => (i - 1 + safeReels.length) % safeReels.length);
  const next = () => setIndex((i) => (i + 1) % safeReels.length);

  return (
    <div className="relative h-full w-full">
      {/* Loading spinner until first frame ready */}
      {!ready && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/60">
          <div className="h-10 w-10 rounded-full border-4 border-white/30 border-l-transparent animate-spin" />
        </div>
      )}

      <video
        ref={vRef}
        src={safeReels[index].src}
        poster={safeReels[index].poster}
        className="h-full w-full object-cover"
        playsInline
        autoPlay
        loop
        muted={muted}
        controls={false}
        onCanPlay={() => setReady(true)}
        onLoadedData={() => setReady(true)}
      />

      {/* Top bar */}
      <div
        className="absolute top-0 left-0 right-0 p-3 bg-gradient-to-b from-black/50 to-transparent"
        style={{ paddingTop: "max(0px, env(safe-area-inset-top))" }}
      >
        <p className="text-sm font-medium">{safeReels[index].caption}</p>
        <span className="text-[10px] text-white/70">{safeReels[index].tag}</span>
      </div>

      {/* Controls */}
      <div
        className="absolute bottom-0 left-0 right-0 p-3 flex items-center justify-between bg-gradient-to-t from-black/60 to-transparent"
        style={{ paddingBottom: "max(0px, env(safe-area-inset-bottom))" }}
      >
        <button onClick={prev} className="px-3 py-1 rounded-full bg-white/15 text-xs hover:bg-white/25">Prev</button>
        <button
          onClick={() => setMuted((m) => !m)}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 text-xs hover:bg-white/25"
        >
          {muted ? <FaVolumeMute size={14} /> : <FaVolumeUp size={14} />} {muted ? "Unmute" : "Mute"}
        </button>
        <button onClick={next} className="px-3 py-1 rounded-full bg-white/15 text-xs hover:bg-white/25">Next</button>
      </div>

      {/* Optional: click outside handled by parent backdrop; add a big close footer if you want */}
      {/* <button onClick={onClose} className="absolute inset-0 -z-10" aria-label="Close" /> */}
    </div>
  );
}
