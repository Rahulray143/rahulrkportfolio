import { Briefcase, MapPin } from "lucide-react";
import { experience } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 bg-white py-20 md:py-28 dark:bg-night-raise/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Experience."
          description="Real-world exposure to clinical environments, medical equipment, and healthcare technology."
        />

        <div className="space-y-8">
          {experience.map((job, i) => (
            <Reveal key={job.organization} delay={i * 0.08}>
              <article className="overflow-hidden rounded-2xl border border-line bg-paper dark:border-night-line dark:bg-night">
                <div className="grid gap-0 lg:grid-cols-[280px_1fr]">
                  {/* meta column */}
                  <div className="border-b border-line bg-white p-6 lg:border-b-0 lg:border-r dark:border-night-line dark:bg-night-raise">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-teal dark:bg-night-line dark:text-teal-soft">
                      <Briefcase size={20} />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold leading-snug text-navy dark:text-white">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-teal">{job.organization}</p>
                    <dl className="mt-5 space-y-2.5 text-sm">
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft dark:text-slate-500">
                          Type
                        </dt>
                        <dd className="mt-0.5 text-ink dark:text-slate-200">{job.type}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft dark:text-slate-500">
                          Duration
                        </dt>
                        <dd className="mt-0.5 text-ink dark:text-slate-200">{job.period}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft dark:text-slate-500">
                          Location
                        </dt>
                        <dd className="mt-0.5 inline-flex items-center gap-1 text-ink dark:text-slate-200">
                          <MapPin size={12} className="text-teal" />
                          {job.location}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* details column */}
                  <div className="p-6 md:p-8">
                    <p className="text-sm leading-relaxed text-ink-soft dark:text-slate-300 md:text-[15px]">
                      {job.summary}
                    </p>
                    <h4 className="mt-6 text-[11px] font-semibold uppercase tracking-[0.15em] text-ink-soft dark:text-slate-400">
                      Key Responsibilities
                    </h4>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {job.responsibilities.map((r) => (
                        <li
                          key={r}
                          className="flex gap-2.5 text-sm leading-relaxed text-ink-soft dark:text-slate-300"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                          {r}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {job.technologies.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-teal/25 bg-teal-soft/60 px-3 py-1 text-xs font-medium text-teal dark:border-teal/30 dark:bg-night-line/60 dark:text-teal-soft"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
