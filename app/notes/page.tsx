import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, GraduationCap } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { courses } from "@/data/courses";

export const metadata: Metadata = {
  title: "Exam Preparation — Courses, Notes & Mock Tests",
  description:
    "Course-wise study notes and mock tests for professional engineering license examinations.",
};

export default function NotesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-paper pt-16 dark:bg-night">
        {/* Page hero */}
        <section className="border-b border-line bg-white dark:border-night-line dark:bg-night-raise">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <Reveal>
              <Link
                href="/#home"
                className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-teal dark:text-slate-400"
              >
                <ArrowRight size={15} className="rotate-180" /> Back to portfolio
              </Link>
              <span className="inline-flex items-center gap-2 rounded-full border border-teal/25 bg-teal-soft/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal dark:border-teal/30 dark:bg-night-line dark:text-teal-soft">
                <GraduationCap size={14} />
                Exam Preparation
              </span>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-navy md:text-5xl dark:text-white">
                Courses, Notes & Mock Tests
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg dark:text-slate-300">
                Everything organized by course — study notes you can preview and
                download, plus timed mock tests for each examination.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Course catalog */}
        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Courses"
              title="Select a Course."
              description="Each course contains its own note resources and practice mock tests."
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((course, i) => (
                <Reveal key={course.slug} delay={i * 0.08}>
                  <Link
                    href={`/notes/${course.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-teal/50 hover:shadow-lg dark:border-night-line dark:bg-night-raise"
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-soft text-teal transition-colors group-hover:bg-teal group-hover:text-white dark:bg-night-line dark:text-teal-soft">
                        <GraduationCap size={22} />
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="text-ink-soft/50 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal"
                      />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-navy dark:text-white">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-teal">
                      {course.tagline}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft dark:text-slate-300">
                      {course.description}
                    </p>
                    <div className="mt-5 flex items-center gap-4 border-t border-line pt-4 text-xs font-medium text-ink-soft dark:border-night-line dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <FileText size={13} className="text-teal" />
                        {course.notes.length} notes
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <ArrowUpRight size={13} className="text-teal" />
                        {course.mockTests.length} mock tests
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
