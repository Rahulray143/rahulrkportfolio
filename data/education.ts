/**
 * Education entries — real qualifications from the resume.
 */
export type EducationEntry = {
  institution: string;
  degree: string;
  department: string;
  period: string;
  location: string;
  achievements: string[];
  coursework: string[];
  icon: "graduation" | "book" | "school";
};

export const education: EducationEntry[] = [
  {
    institution: "KPR Institute of Engineering and Technology",
    degree: "B.E. (Hons) in Biomedical Engineering",
    department: "Biomedical Engineering",
    period: "2022 – 2026",
    location: "Coimbatore, India",
    achievements: [
      "CGPA: 8.52/10",
      "Research internship at Sudha Gopalakrishnan Brain Centre, IIT Madras (fetal & neonatal MRI morphometrics)",
    ],
    coursework: [
      "Biomedical Instrumentation",
      "Medical Electronics",
      "Medical Imaging & Image Processing",
      "Physiological Signal Processing",
      "Clinical Engineering",
      "Embedded Systems",
    ],
    icon: "graduation",
  },
  {
    institution: "Triton International College",
    degree: "Higher Secondary Education",
    department: "Science Stream",
    period: "2020 – 2021",
    location: "Kathmandu, Nepal",
    achievements: ["GPA: 3.33/4.00"],
    coursework: ["Physics", "Chemistry", "Mathematics", "Biology"],
    icon: "school",
  },
];
