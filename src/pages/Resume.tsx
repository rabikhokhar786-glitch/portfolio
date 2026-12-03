import { motion } from "framer-motion";
import { ContactFooter } from "@/components/ContactFooter";

const EXPERIENCE = [
  {
    period: "2023 — Present",
    role: "Principal Design Engineer & Founder",
    company: "Studio Smith, Chicago",
    summary:
      "Partnering with early-stage founders and automotive, audio, and enterprise teams to architect design systems and ship high-craft React/WebGL products.",
  },
  {
    period: "2020 — 2023",
    role: "Staff Creative Technologist",
    company: "Northbound Systems",
    summary:
      "Led motion tooling, adaptive media playback architecture, and core design token infrastructure across flagship web and spatial interfaces.",
  },
  {
    period: "2017 — 2020",
    role: "Senior Product Designer",
    company: "Form & Signal",
    summary:
      "Directed brand identity systems, editorial publications, and fullstack front-end prototypes for cultural and technology clients.",
  },
];

const CAPABILITIES = [
  "Design Systems & Tokens",
  "React / TypeScript / Vite",
  "GSAP & Framer Motion",
  "WebGL & Shader Direction",
  "Adaptive HLS Streaming",
  "Editorial Typography",
];

export default function Resume() {
  return (
    <main className="min-h-screen bg-bg text-text-primary pt-32">
      <section className="max-w-[1000px] mx-auto px-6 md:px-10 lg:px-16 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Curriculum Vitae
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <h1 className="text-4xl md:text-6xl font-light tracking-tight">
                Michael <span className="font-display italic">Smith</span>
              </h1>
              <p className="text-sm md:text-base text-muted mt-3 max-w-lg">
                Creative, Fullstack Engineer, Founder & Scholar based in
                Chicago, IL. Over two decades crafting calm, tactile digital
                systems.
              </p>
            </div>

            <a
              href="mailto:hello@michaelsmith.com?subject=Resume%20Request"
              className="group relative inline-flex rounded-full p-[1.5px] shrink-0 self-start md:self-auto"
            >
              <span className="absolute inset-0 rounded-full bg-stroke group-hover:opacity-0 transition-opacity" />
              <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 rounded-full bg-bg px-6 py-2.5 text-sm text-text-primary">
                Request PDF ↗
              </span>
            </a>
          </div>

          {/* Experience */}
          <div className="border-t border-stroke pt-10 mb-14">
            <h2 className="text-xs text-muted uppercase tracking-[0.3em] mb-8">
              Experience
            </h2>
            <div className="flex flex-col gap-6">
              {EXPERIENCE.map((item) => (
                <div
                  key={item.period}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 p-6 rounded-3xl bg-surface/30 border border-stroke"
                >
                  <div className="md:col-span-4">
                    <p className="text-xs text-muted uppercase tracking-[0.2em]">
                      {item.period}
                    </p>
                    <p className="text-sm text-text-primary/80 mt-1">
                      {item.company}
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="text-xl font-display italic text-text-primary mb-2">
                      {item.role}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Capabilities & Education */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-stroke pt-10">
            <div>
              <h2 className="text-xs text-muted uppercase tracking-[0.3em] mb-5">
                Disciplines
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {CAPABILITIES.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-full border border-stroke bg-surface/40 px-4 py-2 text-xs text-text-primary/90"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xs text-muted uppercase tracking-[0.3em] mb-5">
                Education
              </h2>
              <div className="p-6 rounded-3xl bg-surface/30 border border-stroke">
                <p className="text-xs text-muted uppercase tracking-[0.2em]">
                  School of the Art Institute of Chicago
                </p>
                <p className="text-xl font-display italic text-text-primary mt-1">
                  M.Des. Designed Objects & Interaction Systems
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <ContactFooter />
    </main>
  );
}
