import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PROJECTS } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function SelectedWorks() {
  return (
    <section id="selected-works" className="bg-bg py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Selected Work"
          titlePrefix="Featured"
          titleItalic="projects"
          subtext="A selection of projects I've worked on, from concept to launch."
          actionLabel="View all work"
          actionTo="/work"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: "-80px" }}
              className={`${project.colSpan}`}
            >
              <Link
                to={`/work/${project.slug}`}
                className={`group relative block w-full ${project.aspectClass} bg-surface border border-stroke rounded-3xl overflow-hidden`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Halftone overlay */}
                <div className="absolute inset-0 halftone-overlay opacity-20 mix-blend-multiply pointer-events-none" />

                {/* Subtle bottom caption on mobile/idle */}
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex items-end justify-between md:opacity-0 md:group-hover:opacity-0 transition-opacity">
                  <div>
                    <p className="text-[11px] text-white/70 uppercase tracking-[0.2em]">
                      {project.category}
                    </p>
                    <h3 className="text-xl font-display italic text-white mt-0.5">
                      {project.title}
                    </h3>
                  </div>
                  <span className="text-xs text-white/70">{project.year}</span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-bg/70 opacity-0 group-hover:opacity-100 backdrop-blur-lg transition-all duration-500 flex items-center justify-center p-6">
                  <div className="relative rounded-full p-[2px] accent-gradient-animated shadow-xl translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="bg-white text-bg rounded-full px-6 py-2.5 text-sm font-medium tracking-tight">
                      View —{" "}
                      <span className="font-display italic text-base">
                        {project.title}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile View All button */}
        <div className="mt-8 flex justify-center md:hidden">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3 text-sm text-text-primary"
          >
            <span>View all work</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
