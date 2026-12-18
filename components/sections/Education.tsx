import { BookOpen, GraduationCap, MapPin, School } from "lucide-react";
import { education } from "@/data/education";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const icons = {
  graduation: GraduationCap,
  book: BookOpen,
  school: School,
};

export default function Education() {
  return (
    <section id="education" className="scroll-mt-20 bg-paper py-20 md:py-28 dark:bg-night">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="My Academic Journey."
          description="A chronological record of the qualifications that shaped my path into biomedical engineering."
        />

        <div className="relative">
          {/* timeline spine */}
          <div
            className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-teal via-teal/40 to-transparent md:left-1/2"
            aria-hidden="true"
          />

          <ol className="space-y-10">
            {education.map((entry, i) => {
              const Icon = icons[entry.icon];
              const left = i % 2 === 0;
              return (
                <li key={entry.institution} className="relative md:grid md:grid-cols-2 md:gap-12">
                  {/* node */}
                  <span
                    className={cn(
                      "absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-teal bg-paper text-teal md:left-1/2 md:-translate-x-1/2 dark:bg-night",
                      left ? "md:col-start-1 md:justify-self-end md:mr-0" : ""
                    )}
                    aria-hidden="true"
                  >
                    <Icon size={16} />
                  </span>

                  <Reveal
                    delay={0.05}
                    className={cn(
                      "ml-14 md:ml-0",
                      left
                        ? "md:col-start-1 md:pr-4 md:text-right"
                        : "md:col-start-2 md:pl-4"
                    )}
                  >
                    <article className="group rounded-2xl border border-line bg-white p-6 transition-shadow hover:shadow-lg md:p-7 dark:border-night-line dark:bg-night-raise">
                      <div
                        className={cn(
                          "flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-wider text-teal",
                          left && "md:justify-end"
                        )}
                      >
                        <span>{entry.period}</span>
                        <span className="inline-flex items-center gap-1 text-ink-soft normal-case tracking-normal dark:text-slate-400">
                          <MapPin size={12} /> {entry.location}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold text-navy md:text-2xl dark:text-white">
                        {entry.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-teal">{entry.department}</p>
                      <p className="mt-1 text-sm text-ink-soft dark:text-slate-400">
                        {entry.institution}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {entry.achievements.map((a) => (
                          <li
                            key={a}
                            className="flex gap-2 text-sm leading-relaxed text-ink-soft dark:text-slate-300"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal" />
                            {a}
                          </li>
                        ))}
                      </ul>

                      <div className={cn("mt-5", left && "md:text-right")}>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft dark:text-slate-500">
                          Relevant Coursework
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5 md:justify-start">
                          {entry.coursework.map((c) => (
                            <span
                              key={c}
                              className="rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-ink-soft dark:border-night-line dark:text-slate-300"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
