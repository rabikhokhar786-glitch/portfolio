import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { HLS_VIDEO_URL } from "@/data/portfolio";
import { HlsVideo } from "./HlsVideo";

const ROLES = ["Creative", "Fullstack", "Founder", "Scholar"];

interface HeroProps {
  ready?: boolean;
}

export function Hero({ ready = true }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!ready || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".name-reveal",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2 },
        0.1
      ).fromTo(
        ".blur-in",
        { opacity: 0, filter: "blur(10px)", y: 20 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.1 },
        0.3
      );
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-bg"
    >
      {/* Background HLS Video */}
      <HlsVideo
        src={HLS_VIDEO_URL}
        className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent pointer-events-none" />

      {/* Centered Hero Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-16">
        <p className="text-xs text-muted uppercase tracking-[0.3em] mb-8 blur-in">
          COLLECTION '26
        </p>

        <h1 className="text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6 name-reveal">
          Muhammad Rabeeya
        </h1>

        <p className="text-base md:text-lg text-muted mb-6 blur-in">
          A{" "}
          <span
            key={roleIndex}
            className="font-display italic text-text-primary animate-role-fade-in inline-block min-w-[5.2rem]"
          >
            {ROLES[roleIndex]}
          </span>{" "}
          lives in Chicago.
        </p>

        <p className="text-sm md:text-base text-muted max-w-md mb-12 blur-in leading-relaxed">
          Designing seamless digital interactions by focusing on the unique
          nuances which bring systems to life.
        </p>

        {/* CTA Buttons */}
        <div className="inline-flex flex-wrap items-center justify-center gap-4 blur-in">
          {/* See Works - Solid button */}
          <button
            type="button"
            onClick={() => scrollToSection("selected-works")}
            className="group relative rounded-full p-[2px] transition-transform duration-300 hover:scale-105"
          >
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 block rounded-full bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary text-sm px-7 py-3.5 font-medium transition-colors duration-300">
              See Works
            </span>
          </button>

          {/* Reach out... - Outlined button */}
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="group relative rounded-full p-[2px] transition-transform duration-300 hover:scale-105"
          >
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 block rounded-full border-2 border-stroke group-hover:border-transparent bg-bg text-text-primary text-sm px-7 py-3.5 font-medium transition-colors duration-300">
              Reach out...
            </span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollToSection("selected-works")}
        aria-label="Scroll to selected works"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 group"
      >
        <span className="text-xs text-muted uppercase tracking-[0.2em] group-hover:text-text-primary transition-colors">
          SCROLL
        </span>
        <span className="w-px h-10 bg-stroke relative overflow-hidden block">
          <span className="absolute inset-x-0 top-0 h-1/2 accent-gradient animate-scroll-down" />
        </span>
      </button>
    </section>
  );
}
