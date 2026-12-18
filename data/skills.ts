/**
 * Skills organized by category — sourced from the resume.
 */
export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming & Software",
    description: "Tools used in research and development",
    items: [
      "Python",
      "MATLAB",
      "ITK-SNAP",
      "3D Slicer",
      "MeshLab",
      "Tinkercad",
    ],
  },
  {
    title: "Embedded Systems",
    description: "Hardware and circuit development",
    items: [
      "Raspberry Pi Pico",
      "Arduino",
      "Sensor-Interfacing Circuits",
      "Biosignal Acquisition",
      "Firmware Development",
    ],
  },
  {
    title: "Biomedical Engineering",
    description: "Clinical and device expertise",
    items: [
      "Medical Device Calibration",
      "Preventive Maintenance",
      "Medical Image Processing",
      "Patient Monitoring Systems",
      "Anesthesia & Critical Care Equipment",
      "Dialysis & Ventilator Systems",
      "Clinical Engineering Support",
    ],
  },
];

export const interests = [
  {
    title: "Medical Device Innovation",
    description: "Designing safer, smarter devices for clinical use.",
    icon: "lightbulb",
  },
  {
    title: "Clinical Engineering",
    description: "Bridging engineering and clinical teams in hospitals.",
    icon: "stethoscope",
  },
  {
    title: "Medical Imaging",
    description: "Neuroimaging, MRI analysis, and diagnostic imaging workflows.",
    icon: "scan",
  },
  {
    title: "Healthcare Technology",
    description: "IoT monitoring and digital systems transforming patient care.",
    icon: "heartPulse",
  },
  {
    title: "Biomedical Signal Processing",
    description: "EMG, ECG, and physiological signal acquisition and analysis.",
    icon: "activity",
  },
  {
    title: "Medical Equipment Maintenance",
    description: "Keeping critical devices safe, calibrated, and reliable.",
    icon: "wrench",
  },
  {
    title: "Research & Development",
    description: "Fetal/neonatal neuroimaging and morphometric analysis.",
    icon: "flask",
  },
  {
    title: "Embedded Healthcare Devices",
    description: "Microcontroller-based systems for medical and assistive applications.",
    icon: "monitor",
  },
];
