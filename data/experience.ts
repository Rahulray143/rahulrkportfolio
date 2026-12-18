/**
 * Experience entries — real roles from the resume.
 */
export type ExperienceEntry = {
  organization: string;
  role: string;
  type: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
};

export const experience: ExperienceEntry[] = [
  {
    organization: "Biomed International Pvt. Ltd.",
    role: "Biomedical Engineer — Critical Care",
    type: "Full-time",
    period: "Sep 2026 – Present",
    location: "Kathmandu, Nepal",
    summary:
      "Clinical engineering role focused on critical care medical equipment — inspection, installation, functional testing, preventive maintenance, calibration, and technical support.",
    responsibilities: [
      "Inspection, installation, and functional testing of critical care medical equipment",
      "Work with Syringe Pumps, Infusion Pumps, Anesthesia Machines, Electrosurgical Units (Cautery), and Radiometer ABG Analyzers",
      "Preventive maintenance, calibration, troubleshooting, and equipment performance verification",
      "Technical support for medical equipment operation, maintenance, and documentation",
    ],
    technologies: [
      "Anesthesia Machines",
      "Syringe & Infusion Pumps",
      "Electrosurgical Units",
      "ABG Analyzers",
      "Preventive Maintenance",
    ],
  },
  {
    organization: "Vayodha Hospital",
    role: "Biomedical Engineering Intern",
    type: "Internship",
    period: "Jul 2026 – Sep 2026",
    location: "Kathmandu, Nepal",
    summary:
      "Hospital-based internship supporting safe and reliable medical equipment operations through inspection, routine checks, and preventive maintenance.",
    responsibilities: [
      "Regular inspection and functional checks of medical equipment",
      "Practical knowledge of Dialysis and Ventilator systems — operation, maintenance requirements, routine checks",
      "Exposure to Short Wave Diathermy and Electrical Diathermy equipment and clinical applications",
      "Preventive maintenance, basic troubleshooting, and equipment issue identification",
      "Equipment monitoring, documentation, and coordination with clinical staff",
    ],
    technologies: [
      "Dialysis Systems",
      "Ventilators",
      "Diathermy Equipment",
      "Preventive Maintenance",
    ],
  },
  {
    organization: "Sudha Gopalakrishnan Brain Centre, IIT Madras",
    role: "Research Intern",
    type: "Research Internship",
    period: "Aug 2025 – Nov 2025",
    location: "Chennai, India",
    summary:
      "Neuroimaging research on fetal and neonatal brain morphometrics using MRI datasets — building processing workflows for brain extraction, reconstruction, and growth-trajectory analysis.",
    responsibilities: [
      "Worked with 2nd-trimester fetal and 3rd-trimester in-utero and postnatal MRI datasets for brain morphometric analysis",
      "Developed workflows for brain extraction, resampling, super-resolution reconstruction (NiftyMIC), reorientation (ANTs), and deconvolution (NSOL)",
      "Computed brain shape, volume, and surface area using the KSI morphometric framework and MeshLab",
      "Analyzed brain growth trajectories across gestational stages",
    ],
    technologies: [
      "NiftyMIC",
      "ANTs",
      "NSOL",
      "MeshLab",
      "Fetal & Neonatal MRI",
    ],
  },
  {
    organization: "NAMS – Bir Hospital",
    role: "Biomedical Engineering Intern",
    type: "Internship",
    period: "Jul 2025 – Aug 2025",
    location: "Kathmandu, Nepal",
    summary:
      "Hospital internship covering installation, calibration, and preventive maintenance of major diagnostic and therapeutic imaging systems.",
    responsibilities: [
      "Installation, calibration, and preventive maintenance of Ultrasound, MRI, X-ray, Endoscopy, and Ventilator systems",
      "Supported biomedical engineers during equipment safety checks, troubleshooting, performance validation, and technical documentation",
    ],
    technologies: [
      "Ultrasound",
      "MRI",
      "X-ray",
      "Endoscopy",
      "Ventilators",
    ],
  },
  {
    organization: "Emglitz Technologies",
    role: "Embedded Systems Intern",
    type: "Internship",
    period: "Jun 2024 – Jul 2024",
    location: "Coimbatore, India",
    summary:
      "Hardware development internship building sensor-interfacing and biosignal-acquisition circuits for biomedical applications.",
    responsibilities: [
      "Embedded-system hardware development using Arduino and Raspberry Pi Pico",
      "Designed and tested sensor-interfacing and biosignal-acquisition circuits for biomedical applications",
    ],
    technologies: ["Arduino", "Raspberry Pi Pico", "Sensor Interfacing", "Biosignal Acquisition"],
  },
  {
    organization: "NAMS – National Trauma Center",
    role: "Clinical Engineering Trainee",
    type: "Training",
    period: "Jan 2024 – Feb 2024",
    location: "Kathmandu, Nepal",
    summary:
      "Entry-level clinical engineering training in hospital-based biomedical operations and equipment lifecycle management.",
    responsibilities: [
      "Calibration, baseline testing, and preventive maintenance of C-Arm, X-ray, and Ventilator equipment",
      "Practical experience in hospital-based biomedical engineering operations and equipment lifecycle management",
    ],
    technologies: ["C-Arm", "X-ray", "Ventilators", "Calibration"],
  },
];
