import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, FileText, GraduationCap } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import NoteCard from "@/components/notes/NoteCard";
import MockTestsGrid from "@/components/notes/MockTestsGrid";
import { courses, getCourse } from "@/data/courses";

// Auth-gated route — instant navigation validation isn't applicable
export const instant = false;

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};
  return {
    title: `${course.title} — Notes & Mock Tests`,
    description: course.description,
  };
}

export default async function CoursePage({
  params,
}: PageProps<"/notes/[slug]">) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-paper pt-16 dark:bg-night">
        {/* Course hero */}
        <section className="border-b border-line bg-white dark:border-night-line dark:bg-night-raise">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <Reveal>
              <nav aria-label="Breadcrumb" className="mb-6">
                <Link
                  href="/notes"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-teal dark:text-slate-400"
                >
                  <ArrowLeft size={15} /> All courses
                </Link>
              </nav>
              <div className="flex items-start gap-4">
                <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-soft text-teal sm:flex dark:bg-night-line dark:text-teal-soft">
                  <GraduationCap size={26} />
                </span>
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/25 bg-teal-soft/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal dark:border-teal/30 dark:bg-night-line dark:text-teal-soft">
                    {course.tagline}
                  </span>
                  <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy md:text-4xl dark:text-white">
                    {course.title}
                  </h1>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft dark:text-slate-300">
                    {course.description}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-xs font-medium text-ink-soft dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <FileText size={13} className="text-teal" />
                      {course.notes.length} note resources
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ArrowRight size={13} className="text-teal" />
                      {course.mockTests.length} mock tests
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Section 1 — Note resources */}
        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Section 1"
              title="Note Resources."
              description="Preview each note in the browser via its Google Drive link, or download the file for offline study."
            />
            <div className="space-y-10">
              {course.notes.map((note) => (
                <NoteCard key={note.title} note={note} />
              ))}
            </div>
          </div>
        </section>

        {/* Section 2 — Mock tests */}
        <section className="border-t border-line bg-white py-16 md:py-20 dark:border-night-line dark:bg-night-raise">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Section 2"
              title="Mock Tests."
              description="Timed practice exams for this course. Each test opens in a new tab."
            />
            <MockTestsGrid tests={course.mockTests} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
