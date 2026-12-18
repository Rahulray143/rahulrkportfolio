import {
  Activity,
  FlaskConical,
  HeartPulse,
  Lightbulb,
  MonitorSmartphone,
  ScanLine,
  Stethoscope,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { interests, skillGroups } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const interestIcons: Record<string, LucideIcon> = {
  lightbulb: Lightbulb,
  stethoscope: Stethoscope,
  scan: ScanLine,
  heartPulse: HeartPulse,
  activity: Activity,
  wrench: Wrench,
  flask: FlaskConical,
  monitor: MonitorSmartphone,
};

export default function Skills() {
  return (
    <>
      {/* Technical expertise */}
      <section id="skills" className="scroll-mt-20 bg-paper py-20 md:py-28 dark:bg-night">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Skills"
            title="Technical Expertise."
            description="A structured view of the knowledge and practical skills I am building as a biomedical engineer."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {skillGroups.map((group, gi) => (
              <Reveal key={group.title} delay={gi * 0.08}>
                <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 dark:border-night-line dark:bg-night-raise">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-teal">
                    {group.description}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy dark:text-white">
                    {group.title}
                  </h3>
                  <ul className="mt-5 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft dark:text-slate-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Areas of interest */}
      <section className="scroll-mt-20 bg-white py-20 md:py-24 dark:bg-night-raise/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Interests"
            title="Areas of Interest."
            align="center"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {interests.map((item, i) => {
              const Icon = interestIcons[item.icon] ?? Activity;
              return (
                <Reveal key={item.title} delay={(i % 4) * 0.06}>
                  <div
                    className={cn(
                      "group h-full rounded-xl border border-line bg-paper p-5 transition-all",
                      "hover:-translate-y-1 hover:border-teal/50 hover:shadow-md",
                      "dark:border-night-line dark:bg-night"
                    )}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-soft text-teal transition-colors group-hover:bg-teal group-hover:text-white dark:bg-night-line dark:text-teal-soft">
                      <Icon size={18} />
                    </span>
                    <h3 className="mt-3.5 font-display text-[15px] font-bold text-navy dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
