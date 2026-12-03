import { useEffect, useRef } from "react";
import gsap from "gsap";
import { HLS_VIDEO_URL } from "@/data/portfolio";
import { HlsVideo } from "./HlsVideo";

const MARQUEE_PHRASE = "BUILDING THE FUTURE • ";
const SOCIALS = [
  { label: "Twitter", href: "https://x.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
  { label: "GitHub", href: "https://github.com" },
];

export function ContactFooter() {
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!marqueeTrackRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(marqueeTrackRef.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);

  const repeatedText = Array.from({ length: 10 }, () => MARQUEE_PHRASE).join(
    ""
  );

  return (
    <footer
      id="contact"
      className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden"
    >
      {/* Background Video (flipped vertically) */}
      <HlsVideo
        src={HLS_VIDEO_URL}
        className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1] pointer-events-none"
      />

      {/* Heavier dark overlay */}
      <div className="absolute inset-0 bg-black/60 pointer-events-none" />

      {/* Top fade into bg */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-bg to-transparent pointer-events-none" />

      {/* GSAP Marquee */}
      <div className="relative z-10 overflow-hidden py-8 md:py-12 border-y border-white/10">
        <div
          ref={marqueeTrackRef}
          className="flex whitespace-nowrap w-max will-change-transform"
        >
          <span className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary/90 tracking-tight pr-4">
            {repeatedText}
          </span>
          <span
            aria-hidden="true"
            className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary/90 tracking-tight pr-4"
          >
            {repeatedText}
          </span>
        </div>
      </div>

      {/* CTA */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-24 flex flex-col items-center text-center">
        <p className="text-xs text-muted uppercase tracking-[0.3em] mb-5">
          Start a conversation
        </p>
        <h2 className="text-3xl md:text-5xl font-light text-text-primary mb-8 max-w-xl leading-tight">
          Have a system or product worth{" "}
          <span className="font-display italic">crafting together?</span>
        </h2>

        <a
          href="mailto:hello@michaelsmith.com"
          className="group relative inline-flex rounded-full p-[2px] transition-transform duration-300 hover:scale-105"
        >
          <span className="absolute inset-0 rounded-full bg-stroke transition-opacity duration-300 group-hover:opacity-0" />
          <span className="absolute inset-0 rounded-full accent-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="relative z-10 inline-flex items-center gap-3 rounded-full bg-bg px-7 py-3.5 text-sm md:text-base text-text-primary">
            <span>hello@michaelsmith.com</span>
            <span className="text-muted group-hover:text-text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200">
              ↗
            </span>
          </span>
        </a>
      </div>

      {/* Footer Bar */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <div className="flex flex-wrap items-center justify-center gap-6">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="hover:text-text-primary transition-colors duration-200"
            >
              {social.label}
            </a>
          ))}
        </div>

        <div className="inline-flex items-center gap-2.5 text-text-primary/80">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>Available for projects</span>
        </div>

        <div>© 2026 Michael Smith</div>
      </div>
    </footer>
  );
}
