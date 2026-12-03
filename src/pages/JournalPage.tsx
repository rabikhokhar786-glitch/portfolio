import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { JOURNAL_ENTRIES } from "@/data/portfolio";
import { ContactFooter } from "@/components/ContactFooter";

export default function JournalPage() {
  return (
    <main className="min-h-screen bg-bg text-text-primary pt-32">
      <section className="max-w-[1100px] mx-auto px-6 md:px-10 lg:px-16 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Journal
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight">
            Recent <span className="font-display italic">thoughts</span>
          </h1>
          <p className="text-sm md:text-base text-muted max-w-lg mt-3">
            Notes on dark-mode typography, performance-first motion, and
            building digital instruments.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {JOURNAL_ENTRIES.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <Link
                to={`/journal/${entry.slug}`}
                className="group block h-full rounded-3xl bg-surface/40 hover:bg-surface border border-stroke overflow-hidden transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden bg-surface">
                  <img
                    src={entry.image}
                    alt={entry.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-[11px] text-muted uppercase tracking-[0.2em] mb-2">
                    <span>{entry.tag}</span>
                    <span>·</span>
                    <span>{entry.readTime}</span>
                    <span>·</span>
                    <span>{entry.date}</span>
                  </div>
                  <h2 className="text-2xl font-display italic text-text-primary mb-2">
                    {entry.title}
                  </h2>
                  <p className="text-sm text-muted leading-relaxed">
                    {entry.excerpt}
                  </p>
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
