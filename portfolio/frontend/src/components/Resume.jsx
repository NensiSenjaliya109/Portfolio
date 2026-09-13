import { Download, FileText } from "lucide-react";
import SectionWrapper from "./SectionWrapper.jsx";
import { profile } from "../data/portfolioData.js";

export default function Resume() {
  return (
    <SectionWrapper id="resume" title="Resume" eyebrow="06">
      <div className="rounded-xl border border-black/8 dark:border-white/10 bg-paper-raised dark:bg-ink-raised p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="h-11 w-11 rounded-lg bg-signal/15 flex items-center justify-center shrink-0">
            <FileText size={20} className="text-signal-deep dark:text-signal" strokeWidth={1.75} />
          </div>
          <div>
            <p className="font-medium">{profile.name} — full resume</p>
            <p className="text-sm text-text-secondary dark:text-text-onDarkSecondary mt-0.5">
              Experience, projects, and education in PDF format.
            </p>
          </div>
        </div>
        <a
          href={profile.resumeFile}
          download
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-ink dark:bg-signal px-5 py-2.5 text-sm font-medium text-white dark:text-ink hover:opacity-90 transition-opacity shrink-0"
        >
          <Download size={15} strokeWidth={1.75} />
          Download PDF
        </a>
      </div>
    </SectionWrapper>
  );
}
