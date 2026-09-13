import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/portfolioData.js";

export default function Footer() {
  return (
    <footer className="border-t border-black/8 dark:border-white/10 mt-8">
      <div className="container-page py-8 flex items-center justify-center gap-6">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="text-text-secondary dark:text-text-onDarkSecondary hover:text-signal-deep dark:hover:text-signal transition-colors p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
        >
          <Github size={20} strokeWidth={1.75} />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="text-text-secondary dark:text-text-onDarkSecondary hover:text-signal-deep dark:hover:text-signal transition-colors p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
        >
          <Linkedin size={20} strokeWidth={1.75} />
        </a>
        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Gmail"
          className="text-text-secondary dark:text-text-onDarkSecondary hover:text-signal-deep dark:hover:text-signal transition-colors p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
        >
          <Mail size={20} strokeWidth={1.75} />
        </a>
      </div>
    </footer>
  );
}

