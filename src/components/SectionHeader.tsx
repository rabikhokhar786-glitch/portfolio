import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface SectionHeaderProps {
  eyebrow: string;
  titlePrefix: string;
  titleItalic: string;
  subtext: string;
  actionLabel?: string;
  actionTo?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  titlePrefix,
  titleItalic,
  subtext,
  actionLabel,
  actionTo,
  align = "left",
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
      viewport={{ once: true, margin: "-100px" }}
      className={`mb-10 md:mb-14 ${
        align === "center"
          ? "flex flex-col items-center text-center"
          : "flex flex-col md:flex-row md:items-end md:justify-between gap-6"
      }`}
    >
      <div>
        <div
          className={`flex items-center gap-3 mb-4 ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="w-8 h-px bg-stroke" />
          <span className="text-xs text-muted uppercase tracking-[0.3em]">
            {eyebrow}
          </span>
        </div>

        <h2 className="text-3xl md:text-5xl font-light tracking-tight text-text-primary leading-[1.08]">
          {titlePrefix}{" "}
          <span className="font-display italic font-normal">{titleItalic}</span>
        </h2>

        <p
          className={`text-sm md:text-base text-muted mt-3 max-w-md ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {subtext}
        </p>
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="hidden md:inline-flex group relative rounded-full p-[1.5px] shrink-0 transition-transform duration-300 hover:scale-105"
        >
          <span className="absolute inset-0 rounded-full bg-stroke transition-opacity duration-300 group-hover:opacity-0" />
          <span className="absolute inset-0 rounded-full accent-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-bg px-5 py-2.5 text-sm text-text-primary">
            <span>{actionLabel}</span>
            <span className="text-muted group-hover:text-text-primary group-hover:translate-x-0.5 transition-all duration-200">
              →
            </span>
          </span>
        </Link>
      )}
    </motion.div>
  );
}
