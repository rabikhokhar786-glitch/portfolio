import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PROJECTS } from "@/data/portfolio";
import { ContactFooter } from "@/components/ContactFooter";

const CATEGORIES = [
  "All",
  "Digital Cockpit & Motion",
  "Spatial Web & Editorial",
  "Interactive Documentary",
  "Identity & Packaging System",
];

export default function Work() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <main className="min-h-screen bg-bg text-text-primary pt-32">
      <section className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Archive 2024 — 2026
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.05]">
            Selected <span className="font-display italic">work</span>
          </h1>
          <p className="text-sm md:text-base text-muted max-w-xl mt-4">
            Product systems, interactive architecture, and brand directions
            crafted from early concept through production engineering.
          </p>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2 mt-8">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs transition-colors duration-200 border ${
                  activeCategory === category
                    ? "bg-text-primary text-bg border-text-primary"
                    : "bg-surface/40 text-muted border-stroke hover:text-text-primary hover:border-white/25"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-12">
          {filtered.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={
                activeCategory === "All" ? project.colSpan : "md:col-span-6"
              }
            >
              <Link
                to={`/work/${project.slug}`}
                className="group relative block bg-surface border border-stroke rounded-3xl overflow-hidden"
              >
                <div className={project.aspectClass}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 halftone-overlay opacity-20 mix-blend-multiply pointer-events-none" />
                </div>

                <div className="p-6 flex items-center justify-between gap-4 border-t border-stroke bg-bg/80 backdrop-blur-md">
                  <div>
                    <p className="text-[11px] text-muted uppercase tracking-[0.2em]">
                      {project.category} · {project.client}
                    </p>
                    <h2 className="text-2xl font-display italic text-text-primary mt-1">
                      {project.title}
                    </h2>
                  </div>
                  <span className="text-xs text-muted group-hover:text-text-primary transition-colors">
                    {project.year} ↗
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <ContactFooter />
    </main>
  );
}
