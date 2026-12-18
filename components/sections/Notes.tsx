import Link from "next/link";
import {
  ArrowUpRight,
  ClipboardList,
  FileText,
  GraduationCap,
  Lock,
} from "lucide-react";
import { courses } from "@/data/courses";
import { personal } from "@/data/personal";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import AuthCta from "@/components/auth/AuthCta";

export default function Notes() {
  const totalNotes = courses.reduce((n, c) => n + c.notes.length, 0);
  const totalTests = courses.reduce((n, c) => n + c.mockTests.length, 0);

  return (
    <section
      id="notes"
      className="scroll-mt-20 bg-paper-alt py-20 md:py-28 dark:bg-night-raise/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Study Notes"
          title="License Exam Preparation."
          description={`${personal.licenseName} — curated study notes and mock tests for the ${personal.licenseExam}. Access is restricted to authorized users.`}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, i) => (
            <Reveal key={course.slug} delay={i * 0.08}>
              <Link
                href={`/notes/${course.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-teal/50 hover:shadow-lg dark:border-night-line dark:bg-night"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-soft text-teal transition-colors group-hover:bg-teal group-hover:text-white dark:bg-night-line dark:text-teal-soft">
                    <GraduationCap size={22} />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink-soft dark:border-night-line dark:text-slate-400">
                    <Lock size={10} />
                    Sign-in required
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy dark:text-white">
                  {course.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-teal">
                  {course.tagline}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft dark:text-slate-300">
                  {course.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-line pt-4 dark:border-night-line">
                  <div className="flex items-center gap-4 text-xs font-medium text-ink-soft dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <FileText size={13} className="text-teal" />
                      {course.notes.length} notes
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ClipboardList size={13} className="text-teal" />
                      {course.mockTests.length} mock tests
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal">
                    Open <ArrowUpRight size={13} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col items-center gap-3 text-center">
            <AuthCta notes={totalNotes} tests={totalTests} />
            <p className="text-xs text-ink-soft dark:text-slate-500">
              Notes are shared for authorized students only. Verify against
              official {personal.licenseName} syllabus and guidelines.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
