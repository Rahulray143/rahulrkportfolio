/**
 * Certifications & achievements — only list real credentials.
 * Set verifyUrl to "" to hide the link. Delete placeholder entries.
 */
export type Certification = {
  title: string;
  organization: string;
  date: string;
  description: string;
  verifyUrl: string;
};

export const certifications: Certification[] = [
  {
    // TODO: replace with a real certification or delete this entry
    title: "[Certification / Workshop Name]",
    organization: "[Issuing Organization]",
    date: "Mon YYYY",
    description:
      "Placeholder entry — replace with a real certification, training, workshop, seminar, or achievement.",
    verifyUrl: "",
  },
];
