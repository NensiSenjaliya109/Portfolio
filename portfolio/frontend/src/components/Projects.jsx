import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionWrapper from "./SectionWrapper.jsx";
import { projects, projectFilters } from "../data/portfolioData.js";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.tags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <SectionWrapper id="projects" title="Projects" eyebrow="04">
      <div className="flex flex-wrap gap-2 mb-10">
        {projectFilters.map((filter) => {
          const active = filter === activeFilter;
          return (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={active}
              className={`text-sm px-3.5 py-1.5 rounded-full border transition-colors ${
                active
                  ? "bg-ink text-white dark:bg-signal dark:text-ink border-transparent"
                  : "border-black/15 dark:border-white/15 text-text-secondary dark:text-text-onDarkSecondary hover:border-signal-deep dark:hover:border-signal"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="rounded-xl border border-black/8 dark:border-white/10 bg-paper-raised dark:bg-ink-raised p-6 flex flex-col"
            >
              <div className="flex flex-wrap gap-1.5 mb-3">
                {project.tags.map((tag) => (
                  <span key={tag} className="font-mono text-[11px] px-2 py-0.5 rounded bg-edge/10 text-edge-soft dark:text-edge">
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="text-base font-semibold leading-snug">{project.title}</h3>

              <p className="mt-3 text-sm leading-relaxed text-text-secondary dark:text-text-onDarkSecondary">
                {project.description}
              </p>

              <ul className="mt-3 space-y-1.5">
                {project.points.map((point, i) => (
                  <li key={i} className="text-sm text-text-secondary dark:text-text-onDarkSecondary flex gap-2.5">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-signal shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span key={tech} className="font-mono text-[11px] text-text-secondary dark:text-text-onDarkSecondary">
                    {tech}
                    {tech !== project.stack[project.stack.length - 1] ? " ·" : ""}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="mt-5 pt-4 border-t border-black/5 dark:border-white/10 inline-flex items-center gap-1.5 text-sm font-medium text-signal-deep dark:text-signal hover:underline w-fit"
              >
                {project.linkLabel}
                <ArrowUpRight size={14} strokeWidth={2} />
              </a>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}
