import {
  BookMarked,
  CalendarDays,
  Download,
  ExternalLink,
  FileText,
} from "lucide-react";
import type { NoteEntry } from "@/data/notes";
import Reveal from "@/components/ui/Reveal";

/** Extract the file ID from a Google Drive share URL for embedding. */
export function driveEmbedId(url?: string): string | null {
  if (!url) return null;
  const m =
    url.match(/\/d\/([a-zA-Z0-9_-]+)/) ?? url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return m ? m[1] : null;
}

export default function NoteCard({ note }: { note: NoteEntry }) {
  const driveId = driveEmbedId(note.driveUrl);
  return (
    <Reveal>
      <article className="overflow-hidden rounded-2xl border border-line bg-white dark:border-night-line dark:bg-night-raise">
        <div className="flex items-start justify-between gap-4 p-6 pb-4">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-soft text-teal dark:bg-night-line dark:text-teal-soft">
              <FileText size={20} />
            </span>
            <div>
              <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-0.5 text-[11px] font-medium text-ink-soft dark:border-night-line dark:text-slate-400">
                <BookMarked size={11} className="text-teal" />
                {note.subject}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold leading-snug text-navy dark:text-white">
                {note.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft dark:text-slate-300">
                {note.description}
              </p>
            </div>
          </div>
        </div>

        {/* Google Drive preview */}
        {driveId ? (
          <div className="mx-6 mb-4 overflow-hidden rounded-xl border border-line dark:border-night-line">
            <iframe
              src={`https://drive.google.com/file/d/${driveId}/preview`}
              title={`Preview: ${note.title}`}
              className="h-[480px] w-full bg-paper-alt"
              allow="autoplay"
            />
          </div>
        ) : (
          <div className="mx-6 mb-4 flex h-40 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-paper-alt/60 px-4 text-center dark:border-night-line dark:bg-night">
            <FileText size={22} className="text-ink-soft/50 dark:text-slate-500" />
            <p className="max-w-sm text-xs leading-relaxed text-ink-soft dark:text-slate-400">
              Google Drive preview — paste the file&apos;s share link into{" "}
              <code className="rounded bg-paper-alt px-1 dark:bg-night-line">
                driveUrl
              </code>{" "}
              in <code className="rounded bg-paper-alt px-1 dark:bg-night-line">data/notes.ts</code>
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-4 dark:border-night-line">
          <div className="flex items-center gap-3 text-[11px] text-ink-soft dark:text-slate-400">
            <span>{note.fileLabel}</span>
            {note.updated ? (
              <span className="inline-flex items-center gap-1">
                <CalendarDays size={11} />
                {note.updated}
              </span>
            ) : null}
          </div>
          <div className="flex items-center gap-2">
            {note.driveUrl ? (
              <a
                href={note.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-teal hover:text-teal dark:border-night-line dark:text-white"
              >
                <ExternalLink size={12} /> Open in Drive
              </a>
            ) : null}
            {note.fileUrl ? (
              <a
                href={note.fileUrl}
                download
                className="inline-flex items-center gap-1.5 rounded-full bg-teal px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy dark:hover:bg-teal-soft dark:hover:text-navy"
              >
                <Download size={12} /> Download
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
