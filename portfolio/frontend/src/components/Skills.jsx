import SectionWrapper from "./SectionWrapper.jsx";
import { skillGroups } from "../data/portfolioData.js";

export default function Skills() {
  return (
    <SectionWrapper id="skills" title="Skills" eyebrow="02">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="text-sm font-medium text-text-secondary dark:text-text-onDarkSecondary mb-3">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="font-mono text-xs px-2.5 py-1.5 rounded-md bg-paper-raised dark:bg-ink-raised border border-black/5 dark:border-white/10"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
