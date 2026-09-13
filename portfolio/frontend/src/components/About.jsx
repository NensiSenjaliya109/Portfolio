import SectionWrapper from "./SectionWrapper.jsx";
import { profile } from "../data/portfolioData.js";

export default function About() {
  return (
    <SectionWrapper id="about" title="About" eyebrow="01">
      <div className="grid md:grid-cols-[1fr,auto] gap-12 items-start">
        <p className="max-w-prose text-base sm:text-lg leading-relaxed text-text-secondary dark:text-text-onDarkSecondary">
          I'm a detail-oriented AI Engineer who moved from data analytics into generative AI —
          which means I care as much about whether a system's outputs are correct and measurable
          as I do about whether it's architecturally interesting. Day to day, that looks like
          designing retrieval pipelines, orchestrating multi-agent workflows, and shipping the
          FastAPI services that put them in front of real users. I'm comfortable owning a problem
          from a messy dataset through to a monitored production endpoint.
        </p>

        <dl className="grid grid-cols-2 md:grid-cols-1 gap-x-8 gap-y-5 font-mono text-sm shrink-0">
          <div>
            <dt className="text-text-secondary dark:text-text-onDarkSecondary">Based in</dt>
            <dd className="mt-1">{profile.location}</dd>
          </div>
          <div>
            <dt className="text-text-secondary dark:text-text-onDarkSecondary">Focus</dt>
            <dd className="mt-1">RAG · Agentic AI</dd>
          </div>
          <div>
            <dt className="text-text-secondary dark:text-text-onDarkSecondary">Currently</dt>
            <dd className="mt-1">AI Engineer @ Elision</dd>
          </div>
        </dl>
      </div>
    </SectionWrapper>
  );
}
