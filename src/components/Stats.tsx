import { motion } from "framer-motion";
import { STATS } from "@/data/portfolio";

export function Stats() {
  return (
    <section className="bg-bg py-16 md:py-24 border-t border-b border-stroke/60">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: "-80px" }}
              className="flex flex-col items-center md:items-start text-center md:text-left md:border-l md:first:border-l-0 md:border-stroke md:pl-8 md:first:pl-0"
            >
              <span className="text-5xl md:text-6xl lg:text-7xl font-display italic text-text-primary tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs md:text-sm text-muted uppercase tracking-[0.25em] mt-3">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
