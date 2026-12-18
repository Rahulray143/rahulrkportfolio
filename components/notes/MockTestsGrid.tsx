import { ArrowUpRight, ClipboardList, FileText } from "lucide-react";
import type { MockTest } from "@/data/notes";
import Reveal from "@/components/ui/Reveal";

export default function MockTestsGrid({ tests }: { tests: MockTest[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {tests.map((test, i) => (
        <Reveal key={test.url} delay={(i % 4) * 0.05}>
          <a
            href={test.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-1 hover:border-teal/50 hover:shadow-lg dark:border-night-line dark:bg-night"
          >
            <div className="flex items-start justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy font-display text-sm font-bold text-white transition-colors group-hover:bg-teal dark:bg-night-line dark:text-teal-soft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <ArrowUpRight
                size={17}
                className="text-ink-soft/50 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal"
              />
            </div>
            <h3 className="mt-4 font-display text-base font-bold text-navy dark:text-white">
              {test.title}
            </h3>
            <p className="mt-1 flex-1 text-xs text-ink-soft dark:text-slate-400">
              {test.tag ?? "Practice Test"}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal">
              Start test <ClipboardList size={12} />
            </span>
          </a>
        </Reveal>
      ))}
    </div>
  );
}

export function MockTestCount({ count }: { count: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft dark:text-slate-400">
      <FileText size={12} className="text-teal" />
      {count} tests
    </span>
  );
}
