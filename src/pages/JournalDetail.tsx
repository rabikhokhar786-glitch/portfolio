import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { JOURNAL_ENTRIES } from "@/data/portfolio";
import { ContactFooter } from "@/components/ContactFooter";

export default function JournalDetail() {
  const { slug } = useParams();
  const entry =
    JOURNAL_ENTRIES.find((item) => item.slug === slug) ?? JOURNAL_ENTRIES[0];

  return (
    <main className="min-h-screen bg-bg text-text-primary pt-32">
      <article className="max-w-[780px] mx-auto px-6 md:px-10 pb-24">
        <Link
          to="/journal"
          className="inline-flex items-center gap-2 text-xs text-muted uppercase tracking-[0.2em] hover:text-text-primary transition-colors mb-10"
        >
          <span>←</span>
          <span>All Thoughts</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 text-xs text-muted uppercase tracking-[0.25em] mb-4">
            <span>{entry.tag}</span>
            <span>·</span>
            <span>{entry.readTime}</span>
            <span>·</span>
            <span>{entry.date}</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-display italic text-text-primary leading-[1.05] mb-6">
            {entry.title}
          </h1>

          <p className="text-base md:text-lg text-muted leading-relaxed mb-10">
            {entry.excerpt}
          </p>

          <div className="rounded-3xl overflow-hidden border border-stroke bg-surface aspect-[16/10] mb-12">
            <img
              src={entry.image}
              alt={entry.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-6 text-base md:text-lg text-text-primary/85 leading-relaxed">
            {entry.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </motion.div>
      </article>

      <ContactFooter />
    </main>
  );
}
