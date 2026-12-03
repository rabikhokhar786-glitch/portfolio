import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPLORATIONS, ExplorationItem } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function Explorations() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const rightColRef = useRef<HTMLDivElement | null>(null);
  const [selected, setSelected] = useState<ExplorationItem | null>(null);

  const leftItems = EXPLORATIONS.filter((item) => item.column === "left");
  const rightItems = EXPLORATIONS.filter((item) => item.column === "right");

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: contentRef.current,
        pinSpacing: false,
      });

      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current,
          { y: 120 },
          {
            y: -140,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }

      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current,
          { y: 240 },
          {
            y: -260,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="explorations"
      className="relative min-h-[300vh] bg-bg overflow-hidden"
    >
      {/* Layer 1: Pinned Center */}
      <div
        ref={contentRef}
        className="relative z-10 h-screen flex flex-col items-center justify-center text-center px-6 pointer-events-none"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="w-8 h-px bg-stroke" />
          <span className="text-xs text-muted uppercase tracking-[0.3em]">
            Explorations
          </span>
          <span className="w-8 h-px bg-stroke" />
        </div>

        <h2 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-text-primary leading-[1.05]">
          Visual <span className="font-display italic">playground</span>
        </h2>

        <p className="text-sm md:text-base text-muted max-w-md mt-4 mb-8">
          Rapid experiments in WebGL refraction, kinetic typography, and spatial
          interface studies.
        </p>

        <a
          href="https://dribbble.com"
          target="_blank"
          rel="noreferrer"
          className="pointer-events-auto group relative inline-flex rounded-full p-[1.5px] transition-transform duration-300 hover:scale-105"
        >
          <span className="absolute inset-0 rounded-full bg-stroke transition-opacity duration-300 group-hover:opacity-0" />
          <span className="absolute inset-0 rounded-full accent-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-bg/90 backdrop-blur-md px-6 py-3 text-sm text-text-primary">
            <span>View on Dribbble</span>
            <span className="text-muted group-hover:text-text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200">
              ↗
            </span>
          </span>
        </a>
      </div>

      {/* Layer 2: Parallax Columns */}
      <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center px-6 md:px-10">
        <div className="w-full max-w-[1400px] grid grid-cols-2 gap-12 md:gap-40 py-28">
          <div
            ref={leftColRef}
            className="flex flex-col items-start gap-28 md:gap-44"
          >
            {leftItems.map((item) => (
              <ExplorationCard
                key={item.id}
                item={item}
                onSelect={() => setSelected(item)}
              />
            ))}
          </div>

          <div
            ref={rightColRef}
            className="flex flex-col items-end gap-28 md:gap-44 pt-24 md:pt-48"
          >
            {rightItems.map((item) => (
              <ExplorationCard
                key={item.id}
                item={item}
                onSelect={() => setSelected(item)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-surface border border-stroke rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="aspect-square w-full overflow-hidden bg-bg">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 flex items-center justify-between gap-4 border-t border-stroke">
                <div>
                  <p className="text-xs text-muted uppercase tracking-[0.2em]">
                    {selected.medium} · {selected.year}
                  </p>
                  <h3 className="text-2xl font-display italic text-text-primary mt-1">
                    {selected.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-stroke bg-bg px-5 py-2 text-xs uppercase tracking-[0.15em] text-text-primary hover:border-white/30 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ExplorationCard({
  item,
  onSelect,
}: {
  item: ExplorationItem;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      style={{ transform: `rotate(${item.rotation}deg)` }}
      className="pointer-events-auto group relative w-full max-w-[320px] aspect-square rounded-3xl overflow-hidden bg-surface border border-stroke shadow-2xl transition-all duration-500 hover:scale-105 hover:rotate-0 focus:outline-none"
    >
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5 text-left">
        <div>
          <p className="text-[11px] text-white/70 uppercase tracking-[0.2em]">
            {item.medium}
          </p>
          <p className="text-lg font-display italic text-white">{item.title}</p>
        </div>
      </div>
    </button>
  );
}
