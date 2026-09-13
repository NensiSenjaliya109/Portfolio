import { motion } from "framer-motion";

export default function SectionWrapper({ id, eyebrow, title, children, className = "" }) {
  return (
    <section id={id} className={`container-page py-20 sm:py-28 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {title && (
          <div className="mb-12 flex items-baseline gap-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</h2>
            {eyebrow && (
              <span className="font-mono text-xs text-text-secondary dark:text-text-onDarkSecondary">
                {eyebrow}
              </span>
            )}
          </div>
        )}
        {children}
      </motion.div>
    </section>
  );
}
