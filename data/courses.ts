import { mockTests, notes, type MockTest, type NoteEntry } from "./notes";
import { personal } from "./personal";

/**
 * Courses — each course groups its study notes and mock tests.
 * Add a new course by appending an entry and creating its notes/tests
 * in data/notes.ts (or inline here).
 */
export type Course = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  notes: NoteEntry[];
  mockTests: MockTest[];
};

export const courses: Course[] = [
  {
    slug: "nec-biomedical-license",
    title: `${personal.licenseName} Exam Prep`,
    tagline: personal.licenseExam,
    description:
      "Complete preparation material for the NEC Biomedical Engineering license examination — downloadable notes with Drive previews and a full set of timed mock tests.",
    icon: "graduation",
    notes,
    mockTests,
  },
];

export function getCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}
