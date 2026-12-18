import Image from "next/image";
import { FlaskConical, Microscope, ShieldCheck, Stethoscope } from "lucide-react";
import { about } from "@/data/personal";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const highlightIcons = [FlaskConical, Microscope, ShieldCheck, Stethoscope];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-20 dark:bg-night-raise/30 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="About Me" title={about.heading} />

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Reveal>
              <div className="space-y-5">
                {about.paragraphs.map((p) => (
                  <p
                    key={p.slice(0, 24)}
                    className="text-base leading-relaxed text-ink-soft dark:text-slate-300 md:text-[17px]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {about.highlights.map((h, i) => {
                const Icon = highlightIcons[i % highlightIcons.length];
                return (
                  <Reveal key={h.label} delay={i * 0.06}>
                    <div className="rounded-xl border border-line bg-paper p-4 dark:border-night-line dark:bg-night-raise">
                      <Icon size={18} className="text-teal" />
                      <p className="mt-3 font-display text-xl font-bold text-navy dark:text-white">
                        {h.value}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-ink-soft dark:text-slate-400">
                        {h.label}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="relative">
              <div className="absolute -right-3 -top-3 h-full w-full rounded-2xl border border-teal/30 dark:border-teal/20" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-2xl shadow-xl">
                <Image
                  src={about.image}
                  alt={about.imageAlt}
                  width={900}
                  height={1100}
                  className="h-full w-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
              <div className="absolute -bottom-5 left-5 rounded-xl border border-line bg-white px-5 py-3.5 shadow-lg dark:border-night-line dark:bg-night">
                <p className="font-display text-lg font-bold text-navy dark:text-white">
                  {about.highlights[0]?.value ?? "B.Tech"}
                </p>
                <p className="text-xs text-ink-soft dark:text-slate-400">
                  Biomedical Engineering
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
