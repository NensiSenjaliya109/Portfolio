import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin } from "lucide-react";
import { profile, pipelineStages } from "../data/portfolioData.js";

// Staircase layout so the diagram reads as a real pipeline, not decoration.
const NODES = [
  { x: 30, y: 190 },
  { x: 130, y: 110 },
  { x: 230, y: 190 },
  { x: 330, y: 110 },
  { x: 430, y: 190 },
];
const SEGMENT_LENGTH = 128; // ~sqrt(100^2 + 80^2), consistent across the staircase

export default function Hero() {
  return (
    <section id="top" className="container-page pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="grid lg:grid-cols-[1.1fr,1fr] gap-16 items-center">
        {/* Left: identity */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-sm text-signal-deep dark:text-signal mb-5"
          >
            {profile.tagline}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-semibold tracking-tight"
          >
            I build AI systems that retrieve the right thing and generate the right answer.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mt-6 max-w-prose text-base sm:text-lg text-text-secondary dark:text-text-onDarkSecondary"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center rounded-lg bg-ink dark:bg-signal px-5 py-2.5 text-sm font-medium text-white dark:text-ink hover:opacity-90 transition-opacity"
            >
              See project work
            </a>
            <a
              href={profile.resumeFile}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-black/15 dark:border-white/15 px-5 py-2.5 text-sm font-medium hover:border-signal-deep dark:hover:border-signal transition-colors"
            >
              <Download size={15} strokeWidth={1.75} />
              Resume
            </a>
            <div className="flex items-center gap-3 ml-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-text-secondary dark:text-text-onDarkSecondary hover:text-signal-deep dark:hover:text-signal transition-colors"
              >
                <Github size={19} strokeWidth={1.75} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-text-secondary dark:text-text-onDarkSecondary hover:text-signal-deep dark:hover:text-signal transition-colors"
              >
                <Linkedin size={19} strokeWidth={1.75} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right: the RAG pipeline diagram — the one bold, orchestrated moment */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full"
        >
          <svg viewBox="0 0 480 260" className="w-full h-auto" role="img" aria-label="RAG pipeline: Query, Embed, Retrieve, Generate, Respond">
            {NODES.slice(0, -1).map((n, i) => {
              const next = NODES[i + 1];
              return (
                <line
                  key={i}
                  x1={n.x}
                  y1={n.y}
                  x2={next.x}
                  y2={next.y}
                  stroke="currentColor"
                  className="text-signal/50 dark:text-signal/40 animate-dash"
                  strokeWidth="1.5"
                  style={{
                    strokeDasharray: SEGMENT_LENGTH,
                    strokeDashoffset: SEGMENT_LENGTH,
                    animationDelay: `${0.5 + i * 0.22}s`,
                  }}
                />
              );
            })}
            {NODES.map((n, i) => (
              <g key={i}>
                <motion.circle
                  cx={n.x}
                  cy={n.y}
                  r="7"
                  fill={i % 2 === 0 ? "#E8A33D" : "#2DD4BF"}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.45 + i * 0.22 }}
                  style={{ transformOrigin: `${n.x}px ${n.y}px` }}
                />
                <text
                  x={n.x}
                  y={n.y < 150 ? n.y - 18 : n.y + 30}
                  textAnchor="middle"
                  className="fill-text-primary dark:fill-text-onDark font-mono"
                  fontSize="13"
                >
                  {pipelineStages[i]}
                </text>
              </g>
            ))}
          </svg>
        </motion.div>
      </div>

      <div className="mt-16 hidden sm:flex justify-center text-text-secondary dark:text-text-onDarkSecondary">
        <a href="#about" aria-label="Scroll to About section">
          <ArrowDown size={18} strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
}
