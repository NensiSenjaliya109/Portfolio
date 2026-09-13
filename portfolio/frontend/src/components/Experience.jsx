import SectionWrapper from "./SectionWrapper.jsx";
import { experience } from "../data/portfolioData.js";

export default function Experience() {
  return (
    <SectionWrapper id="experience" title="Experience" eyebrow="03">
      <div className="relative">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-black/10 dark:bg-white/10" />
        <ol className="space-y-12">
          {experience.map((job) => (
            <li key={`${job.org}-${job.start}`} className="relative pl-9">
              <span className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-signal bg-paper dark:bg-ink" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold">
                  {job.role} <span className="font-normal text-text-secondary dark:text-text-onDarkSecondary">· {job.org}</span>
                </h3>
                <span className="font-mono text-xs text-text-secondary dark:text-text-onDarkSecondary whitespace-nowrap">
                  {job.start} – {job.end}
                </span>
              </div>
              <p className="text-sm text-text-secondary dark:text-text-onDarkSecondary mt-0.5">{job.location}</p>
              <ul className="mt-4 space-y-2.5">
                {job.points.map((point, i) => (
                  <li key={i} className="text-[15px] leading-relaxed text-text-secondary dark:text-text-onDarkSecondary max-w-prose flex gap-3">
                    <span className="mt-2 h-1 w-1 rounded-full bg-signal shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </SectionWrapper>
  );
}
