import { Award, BadgeCheck, ExternalLink } from "lucide-react";
import { certifications } from "@/data/certifications";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 bg-white py-20 md:py-28 dark:bg-night-raise/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Continuous Learning & Recognition."
          description="Certifications, training, workshops, and achievements that document ongoing professional growth."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={(i % 3) * 0.07}>
              <article className="group flex h-full flex-col rounded-2xl border border-line bg-paper p-6 transition-all hover:-translate-y-1 hover:border-teal/50 hover:shadow-lg dark:border-night-line dark:bg-night">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-teal transition-colors group-hover:bg-teal group-hover:text-white dark:bg-night-line dark:text-teal-soft">
                    <Award size={20} />
                  </span>
                  <span className="rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-ink-soft dark:border-night-line dark:text-slate-400">
                    {cert.date}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold leading-snug text-navy dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-teal">{cert.organization}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft dark:text-slate-300">
                  {cert.description}
                </p>
                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-teal transition-colors hover:text-navy dark:hover:text-teal-soft"
                  >
                    <BadgeCheck size={15} /> Verify credential
                    <ExternalLink size={13} />
                  </a>
                ) : (
                  <span className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs text-ink-soft/70 dark:text-slate-500">
                    <BadgeCheck size={14} /> Credential details editable in data/certifications.ts
                  </span>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
