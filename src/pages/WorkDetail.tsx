import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { PROJECTS } from "@/data/portfolio";
import { ContactFooter } from "@/components/ContactFooter";

export default function WorkDetail() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug) ?? PROJECTS[0];

  return (
    <main className="min-h-screen bg-bg text-text-primary pt-32">
      <article className="max-w-[1100px] mx-auto px-6 md:px-10 lg:px-16 pb-24">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-xs text-muted uppercase tracking-[0.2em] hover:text-text-primary transition-colors mb-10"
        >
          <span>←</span>
          <span>Back to Work</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="text-xs text-muted uppercase tracking-[0.3em] mb-4">
            {project.category} · {project.year}
          </p>
          <h1 className="text-5xl md:text-7xl font-display italic text-text-primary leading-[0.95] mb-6">
            {project.title}
          </h1>
          <p className="text-base md:text-lg text-muted max-w-2xl leading-relaxed mb-12">
            {project.summary}
          </p>

          <div className="relative rounded-3xl overflow-hidden border border-stroke bg-surface aspect-[16/10] mb-12">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 halftone-overlay opacity-15 mix-blend-multiply pointer-events-none" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-stroke py-8 mb-12">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <p className="text-3xl md:text-4xl font-display italic text-text-primary">
                  {m.value}
                </p>
                <p className="text-xs text-muted uppercase tracking-[0.2em] mt-2">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-xs text-muted uppercase tracking-[0.25em] mb-4">
                Client
              </h2>
              <p className="text-lg text-text-primary">{project.client}</p>
            </div>
            <div>
              <h2 className="text-xs text-muted uppercase tracking-[0.25em] mb-4">
                Deliverables
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-text-primary/85">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 border border-stroke rounded-full px-4 py-2 bg-surface/40"
                  >
                    <span className="w-1.5 h-1.5 rounded-full accent-gradient shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </article>

      <ContactFooter />
    </main>
  );
}
