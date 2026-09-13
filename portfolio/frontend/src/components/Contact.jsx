import { useState } from "react";
import { CheckCircle2, Loader2, Mail, MapPin, XCircle } from "lucide-react";
import SectionWrapper from "./SectionWrapper.jsx";
import { profile } from "../data/portfolioData.js";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <SectionWrapper id="contact" title="Contact" eyebrow="07">
      <div className="grid lg:grid-cols-[1fr,1.3fr] gap-12">
        <div>
          <p className="max-w-prose text-text-secondary dark:text-text-onDarkSecondary leading-relaxed">
            Have a role, a project, or a RAG pipeline that isn't retrieving the right thing?
            I read every message myself and reply from {profile.email}.
          </p>
          <div className="mt-8 space-y-4 font-mono text-sm">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-signal-deep dark:hover:text-signal transition-colors">
              <Mail size={16} strokeWidth={1.75} /> {profile.email}
            </a>
            <div className="flex items-center gap-3 text-text-secondary dark:text-text-onDarkSecondary">
              <MapPin size={16} strokeWidth={1.75} /> {profile.location}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Name" name="name" value={form.name} onChange={handleChange} required />
            <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
          </div>
          <Field label="Subject" name="subject" value={form.subject} onChange={handleChange} required />
          <div>
            <label htmlFor="message" className="text-sm font-medium mb-1.5 block">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={handleChange}
              className="w-full rounded-lg border border-black/12 dark:border-white/12 bg-paper dark:bg-ink px-4 py-3 text-sm focus:outline-none focus-visible:outline-2 focus-visible:outline-signal resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center gap-2 rounded-lg bg-ink dark:bg-signal px-5 py-2.5 text-sm font-medium text-white dark:text-ink hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {status === "loading" && <Loader2 size={15} className="animate-spin" />}
            {status === "loading" ? "Sending…" : "Send message"}
          </button>

          {status === "success" && (
            <p className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 size={16} /> Message sent — thanks, I'll reply soon.
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
              <XCircle size={16} /> {errorMsg}
            </p>
          )}
        </form>
      </div>
    </SectionWrapper>
  );
}

function Field({ label, name, type = "text", value, onChange, required }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium mb-1.5 block">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-black/12 dark:border-white/12 bg-paper dark:bg-ink px-4 py-2.5 text-sm focus:outline-none focus-visible:outline-2 focus-visible:outline-signal"
      />
    </div>
  );
}
