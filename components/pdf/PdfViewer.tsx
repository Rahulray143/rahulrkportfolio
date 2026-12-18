"use client";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { Loader2 } from "lucide-react";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

export default function PdfViewer({ file }: { file: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [numPages, setNumPages] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-[60vh] w-full rounded-xl bg-paper-alt p-2 dark:bg-night sm:p-4"
    >
      <Document
        file={file}
        onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        onLoadError={() => setError(true)}
        loading={
          <div className="flex h-60 items-center justify-center gap-2 text-sm text-ink-soft dark:text-slate-400">
            <Loader2 size={18} className="animate-spin" /> Loading resume…
          </div>
        }
      >
        {error ? (
          <p className="p-6 text-center text-sm text-red-600 dark:text-red-400">
            Couldn&apos;t load the PDF preview.{" "}
            <a href={file} target="_blank" rel="noopener noreferrer" className="underline">
              Open it in a new tab
            </a>
            .
          </p>
        ) : null}
        {width > 0 &&
          Array.from({ length: numPages }, (_, i) => (
          <div key={i} className="mx-auto mb-4 w-fit overflow-hidden rounded-md shadow-md last:mb-0">
            <Page
              pageNumber={i + 1}
              width={width}
              renderTextLayer={false}
              renderAnnotationLayer={false}
            />
          </div>
          ))}
      </Document>
    </div>
  );
}
