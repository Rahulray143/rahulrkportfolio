/**
 * NEC license exam study notes + mock tests.
 *
 * NOTES — two ways to serve each note:
 *   1. Local file: put the file in `public/notes/` and set `fileUrl`.
 *   2. Google Drive preview: set `driveUrl` to the share link
 *      (https://drive.google.com/file/d/<FILE_ID>/view) and the dedicated
 *      /notes page will embed the Drive preview player.
 *
 * MOCK TESTS — `mockTests` powers the card grid on /notes.
 * Titles below were read from the exam pages themselves.
 */
export type NoteEntry = {
  title: string;
  subject: string;
  description: string;
  fileUrl: string;
  fileLabel: string;
  /** Google Drive share URL — enables embedded preview on /notes */
  driveUrl?: string;
  pages?: string;
  updated?: string;
};

export type MockTest = {
  title: string;
  url: string;
  tag?: string;
};

export const notes: NoteEntry[] = [
  {
    title: "Biomedical Instrumentation — Complete Notes",
    subject: "Core Subject",
    description:
      "Comprehensive notes covering transducers, amplifiers, signal conditioning, and medical measurement systems for the NEC license exam.",
    fileUrl: "/notes/biomedical-instrumentation.pdf",
    fileLabel: "PDF",
    // TODO: paste the Google Drive share link to enable preview
    driveUrl: "",
    updated: "Dec 2026",
  },
  {
    title: "Medical Electronics & Circuits",
    subject: "Core Subject",
    description:
      "Notes on analog/digital electronics, patient-isolated circuits, and safety considerations in medical devices.",
    fileUrl: "/notes/medical-electronics.pdf",
    fileLabel: "PDF",
    driveUrl: "",
    updated: "Dec 2026",
  },
  {
    title: "NEC Exam Pattern & Syllabus Summary",
    subject: "Exam Prep",
    description:
      "Breakdown of the license examination structure, marking scheme, and recommended study order.",
    fileUrl: "/notes/nec-exam-pattern.pdf",
    fileLabel: "PDF",
    driveUrl: "",
    updated: "Dec 2026",
  },
];

export const mockTests: MockTest[] = [
  { title: "Mock Test 01", url: "https://t.onlineexammaker.com/doexam/b6Ye1m83e0d.html?authuser=0" },
  { title: "Mock Test 02", url: "https://t.onlineexammaker.com/doexam/rDJeDMKNywQ.html?authuser=0" },
  { title: "Mock Test 03", url: "https://t.onlineexammaker.com/doexam/pQEOj98dyl1.html?authuser=0" },
  { title: "Mock Test 04", url: "https://t.onlineexammaker.com/doexam/6QZO0WdlyJz.html?authuser=0" },
  { title: "Mock Test 05", url: "https://t.onlineexammaker.com/doexam/EvYOq9ZPOn6.html?authuser=0" },
  { title: "Mock Test Set 6", url: "https://t.onlineexammaker.com/doexam/B2xL4l9ELE6.html?authuser=0" },
  { title: "Mock Test 07", url: "https://t.onlineexammaker.com/doexam/XgYOr9xKyP0.html?authuser=0" },
  { title: "Mock Test 08", url: "https://t.onlineexammaker.com/doexam/kN6Lz4AKyA9.html?authuser=0" },
  { title: "Mock Test 09", url: "https://t.onlineexammaker.com/doexam/YngO7bM6yZG.html?authuser=0" },
  { title: "Mock Test 10", url: "https://t.onlineexammaker.com/doexam/4qmex0xRezR.html?authuser=0" },
  { title: "Mock Test 11", url: "https://t.onlineexammaker.com/doexam/rDJeDMajywQ.html?authuser=0" },
  { title: "Mock Test 13", url: "https://t.onlineexammaker.com/doexam/B0Xed9W6yY2.html?authuser=0" },
  { title: "Mock Test Set 14", url: "https://t.onlineexammaker.com/doexam/D06e6X8dO14.html?authuser=0" },
  { title: "Mock Test Set 15", url: "https://t.onlineexammaker.com/doexam/ngGLQpkdOmx.html?authuser=0" },
];
