import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { JOURNAL_ENTRIES } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function Journal() {
  return (
    <section id="journal" className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Journal"
          titlePrefix="Recent"
          titleItalic="thoughts"
          subtext="Essays and field notes on interaction systems, typography, and motion engineering."
          actionLabel="View all"
          actionTo="/journal"
        />

        <div className="flex flex-col gap-4">
          {JOURNAL_ENTRIES.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.07,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: "-60px" }}
            >
              <Link
                to={`/journal/${entry.slug}`}
                className="group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-4 rounded-[40px] sm:rounded-full bg-surface/30 hover:bg-surface border border-stroke transition-all duration-300"
              >
                <div className="flex items-center gap-4 sm:gap-6 flex-1 min-w-0">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border border-stroke shrink-0 bg-surface">
                    <img
                      src={entry.image}
                      alt={entry.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3 text-[11px] text-muted uppercase tracking-[0.2em] mb-1">
                      <span>{entry.tag}</span>
                      <span className="w-1 h-1 rounded-full bg-stroke" />
                      <span>{entry.readTime}</span>
                    </div>
                    <h3 className="text-base sm:text-lg md:text-xl font-normal text-text-primary truncate group-hover:text-white transition-colors">
                      {entry.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 pl-20 sm:pl-0 pr-2 shrink-0">
                  <span className="text-xs text-muted">{entry.date}</span>
                  <span className="w-9 h-9 rounded-full border border-stroke flex items-center justify-center text-muted group-hover:text-text-primary group-hover:border-white/30 group-hover:translate-x-0.5 transition-all duration-300">
                    →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex justify-center md:hidden">
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3 text-sm text-text-primary"
          >
            <span>View all</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
