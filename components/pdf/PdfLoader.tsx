"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

// pdf.js requires DOM APIs — load the viewer client-side only
const PdfViewer = dynamic(() => import("./PdfViewer"), {
  ssr: false,
  loading: () => (
    <div className="flex h-60 items-center justify-center gap-2 text-sm text-ink-soft dark:text-slate-400">
      <Loader2 size={18} className="animate-spin" /> Loading resume…
    </div>
  ),
});

export default function PdfLoader({ file }: { file: string }) {
  return <PdfViewer file={file} />;
}
