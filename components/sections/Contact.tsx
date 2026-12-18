"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { personal } from "@/data/personal";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

type Status = "idle" | "loading" | "success" | "error";

const inputCls =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 outline-none transition-colors focus:border-teal focus:ring-2 focus:ring-teal/20 dark:border-night-line dark:bg-night dark:text-slate-100 dark:placeholder:text-slate-500";

const labelCls =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-soft dark:text-slate-400";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      subject: String(data.get("subject") ?? ""),
      message: String(data.get("message") ?? ""),
      company: String(data.get("company") ?? ""), // honeypot
    };

    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok) {
        setStatus("error");
        setError(json.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError("Network error. Please check your connection and try again.");
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-paper py-20 md:py-28 dark:bg-night">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Left — invitation + contact info */}
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Let's Connect and Build Something Meaningful."
              description="Whether it's a collaboration, a research question, an internship opportunity, or a conversation about medical technology — I'd love to hear from you."
            />

            <Reveal delay={0.1}>
              <ul className="space-y-4">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-soft text-teal dark:bg-night-line dark:text-teal-soft">
                    <Mail size={17} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft dark:text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${personal.email}`}
                      className="text-sm font-medium text-navy transition-colors hover:text-teal dark:text-white"
                    >
                      {personal.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-soft text-teal dark:bg-night-line dark:text-teal-soft">
                    <Phone size={17} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft dark:text-slate-400">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-navy dark:text-white">
                      {personal.phone}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-soft text-teal dark:bg-night-line dark:text-teal-soft">
                    <MapPin size={17} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft dark:text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-medium text-navy dark:text-white">
                      {personal.location}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-soft text-teal dark:bg-night-line dark:text-teal-soft">
                    <LinkedinIcon size={17} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft dark:text-slate-400">
                      LinkedIn
                    </p>
                    <a
                      href={personal.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-navy transition-colors hover:text-teal dark:text-white"
                    >
                      Connect on LinkedIn
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-soft text-teal dark:bg-night-line dark:text-teal-soft">
                    <GithubIcon size={17} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft dark:text-slate-400">
                      GitHub
                    </p>
                    <a
                      href={personal.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-navy transition-colors hover:text-teal dark:text-white"
                    >
                      View on GitHub
                    </a>
                  </div>
                </li>
              </ul>
            </Reveal>
          </div>

          {/* Right — form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8 dark:border-night-line dark:bg-night-raise"
              noValidate={false}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelCls}>
                    Name <span className="text-teal">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    placeholder="Your full name"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelCls}>
                    Email <span className="text-teal">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="subject" className={labelCls}>
                  Subject <span className="text-teal">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={160}
                  placeholder="e.g. Internship opportunity, research collaboration"
                  className={inputCls}
                />
              </div>

              <div className="mt-5">
                <label htmlFor="message" className={labelCls}>
                  Message <span className="text-teal">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={6}
                  placeholder="Tell me about your project, question, or opportunity..."
                  className={`${inputCls} resize-y`}
                />
              </div>

              {/* honeypot — hidden from real users */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />

              {status === "error" && (
                <p className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  {error}
                </p>
              )}

              {status === "success" ? (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-mint/30 bg-teal-soft/60 px-4 py-3.5 dark:border-mint/30 dark:bg-night-line">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-mint" />
                  <div>
                    <p className="text-sm font-semibold text-navy dark:text-white">
                      Message sent successfully.
                    </p>
                    <p className="mt-0.5 text-sm text-ink-soft dark:text-slate-300">
                      Thank you for reaching out — I&apos;ll get back to you
                      soon.
                    </p>
                  </div>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-navy disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto dark:hover:bg-teal-soft dark:hover:text-navy"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send Message
                    </>
                  )}
                </button>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
