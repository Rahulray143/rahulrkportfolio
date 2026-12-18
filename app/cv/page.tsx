import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, FileText } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import PdfLoader from "@/components/pdf/PdfLoader";
import { personal } from "@/data/personal";

export const metadata: Metadata = {
  title: "Resume — Rahul Kumar Yadav",
  description: "Preview and download the resume of Rahul Kumar Yadav, Biomedical Engineer.",
};

export default function CvPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-paper pt-16 dark:bg-night">
        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Reveal>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Link
                  href="/#home"
                  className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-teal dark:text-slate-400"
                >
                  <ArrowLeft size={15} /> Back to portfolio
                </Link>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-teal dark:bg-night-line dark:text-teal-soft">
                    <FileText size={20} />
                  </span>
                  <div>
                    <h1 className="font-display text-2xl font-extrabold tracking-tight text-navy md:text-3xl dark:text-white">
                      Resume
                    </h1>
                    <p className="text-sm text-ink-soft dark:text-slate-400">
                      {personal.name} · {personal.title} · {personal.location}
                    </p>
                  </div>
                </div>
              </div>
              <a
                href={personal.resumeUrl}
                download
                className="inline-flex w-fit items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy dark:hover:bg-teal-soft dark:hover:text-navy"
              >
                <Download size={15} /> Download PDF
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-white shadow-sm dark:border-night-line dark:bg-night-raise">
              <PdfLoader file={personal.resumeUrl} />
            </div>
            <p className="mt-4 text-center text-xs text-ink-soft dark:text-slate-500">
              Can&apos;t see the preview?{" "}
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-teal hover:underline"
              >
                Open the PDF in a new tab
              </a>{" "}
              or{" "}
              <a
                href={personal.resumeUrl}
                download
                className="font-medium text-teal hover:underline"
              >
                download it
              </a>
              .
            </p>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
