import SectionWrapper from "./SectionWrapper.jsx";
import { education } from "../data/portfolioData.js";

export default function Education() {
  return (
    <SectionWrapper id="education" title="Education" eyebrow="05">
      {education.map((edu) => (
        <div
          key={edu.degree}
          className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-black/8 dark:border-white/10 pb-6"
        >
          <div>
            <h3 className="text-lg font-semibold">{edu.degree}</h3>
            <p className="text-sm text-text-secondary dark:text-text-onDarkSecondary mt-1">{edu.school}</p>
          </div>
          <div className="text-right">
            <span className="font-mono text-xs text-text-secondary dark:text-text-onDarkSecondary block">
              {edu.start} – {edu.end}
            </span>
            <span className="font-mono text-xs text-signal-deep dark:text-signal block mt-1">{edu.detail}</span>
          </div>
        </div>
      ))}
    </SectionWrapper>
  );
}
