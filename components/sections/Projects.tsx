"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { projects, type Project } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="scroll-mt-20 bg-paper py-20 md:py-28 dark:bg-night">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Projects & Technical Exploration."
          description="Engineering explorations that connect theory to practice — from instrumentation concepts to healthcare technology."
        />

        <div className="space-y-10">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={0.05}>
              <article
                className={`grid overflow-hidden rounded-2xl border border-line bg-white dark:border-night-line dark:bg-night-raise lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[direction:rtl]" : ""
                }`}
              >
                <button
                  onClick={() => setSelected(project)}
                  className="group relative block h-64 w-full overflow-hidden text-left sm:h-80 lg:h-full lg:[direction:ltr]"
                  aria-label={`View details for ${project.title}`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <span className="absolute bottom-4 right-4 rounded-full bg-white/90 p-2.5 text-navy opacity-0 backdrop-blur transition-all group-hover:opacity-100 dark:bg-night/80 dark:text-white">
                    <ArrowUpRight size={18} />
                  </span>
                </button>

                <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10 lg:[direction:ltr]">
                  <span className="w-fit rounded-full border border-teal/25 bg-teal-soft/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal dark:border-teal/30 dark:bg-night-line dark:text-teal-soft">
                    {project.category}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-navy dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft dark:text-slate-300">
                    {project.description}
                  </p>

                  <dl className="mt-6 space-y-4">
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft dark:text-slate-400">
                        Problem Statement
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink-soft dark:text-slate-300">
                        {project.problem}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft dark:text-slate-400">
                        Engineering Approach
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink-soft dark:text-slate-300">
                        {project.approach}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft dark:text-slate-400">
                        Outcome
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink-soft dark:text-slate-300">
                        {project.outcome}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-soft dark:border-night-line dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal dark:bg-teal dark:hover:bg-teal-soft dark:hover:text-navy"
                    >
                      View Project <ArrowUpRight size={15} />
                    </button>
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal dark:border-night-line dark:text-white"
                      >
                        <GithubIcon size={15} /> GitHub
                      </a>
                    ) : null}
                    {project.docs ? (
                      <a
                        href={project.docs}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal dark:border-night-line dark:text-white"
                      >
                        <ExternalLink size={15} /> Documentation
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-end justify-center bg-navy-deep/70 backdrop-blur-sm sm:items-center sm:p-6"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl dark:bg-night-raise"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 rounded-full bg-navy-deep/60 p-2 text-white backdrop-blur transition-colors hover:bg-navy-deep"
              >
                <X size={18} />
              </button>

              <div className="relative h-52 sm:h-60">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  sizes="(max-width: 672px) 100vw, 672px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night-raise to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="rounded-full bg-teal px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    {selected.category}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {selected.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-5 p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-ink-soft dark:text-slate-300">
                  {selected.description}
                </p>
                {(
                  [
                    ["Problem Statement", selected.problem],
                    ["Engineering Approach", selected.approach],
                    ["Technologies & Tools", selected.tools.join(", ")],
                    ["Outcome", selected.outcome],
                  ] as const
                ).map(([label, value]) => (
                  <div key={label}>
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-teal">
                      {label}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-slate-300">
                      {value}
                    </p>
                  </div>
                ))}
                <div className="flex flex-wrap gap-3 pt-1">
                  {selected.github ? (
                    <a
                      href={selected.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white dark:bg-teal dark:text-white"
                    >
                      <GithubIcon size={15} /> View on GitHub
                    </a>
                  ) : null}
                  {selected.docs ? (
                    <a
                      href={selected.docs}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-navy dark:border-night-line dark:text-white"
                    >
                      <ExternalLink size={15} /> Documentation
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
