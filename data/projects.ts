/**
 * Projects — real projects from the resume.
 */
export type Project = {
  title: string;
  category: string;
  description: string;
  problem: string;
  approach: string;
  tools: string[];
  outcome: string;
  image: string;
  github?: string;
  docs?: string;
};

const px = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const projects: Project[] = [
  {
    title: "KSI — Morphometric Brain Analysis",
    category: "Neuroimaging Research · IIT Madras",
    description:
      "A morphometric analysis workflow for fetal and neonatal brain MRI datasets, developed during a research internship at the Sudha Gopalakrishnan Brain Centre, IIT Madras.",
    problem:
      "Quantifying early brain development requires robust processing of heterogeneous fetal and in-utero MRI data across gestational stages.",
    approach:
      "Built a pipeline covering brain extraction, resampling, super-resolution reconstruction (NiftyMIC), reorientation (ANTs), and deconvolution (NSOL), then computed shape, volume, and surface area using the KSI morphometric framework and MeshLab.",
    tools: ["NiftyMIC", "ANTs", "NSOL", "MeshLab", "Fetal & Neonatal MRI"],
    outcome:
      "Analyzed brain growth trajectories across different gestational stages using 2nd-trimester fetal and 3rd-trimester in-utero and postnatal MRI datasets.",
    image: px(13176358),
  },
  {
    title: "IoT Healthcare Application: Real-Time Health Surveillance",
    category: "IoT & Healthcare Monitoring",
    description:
      "An IoT-based healthcare monitoring system designed for infant safety and remote patient monitoring.",
    problem:
      "Caregivers need continuous, automated awareness of a patient's movement, distress signals, and vital environmental conditions — especially for infants.",
    approach:
      "Integrated PIR sensors for movement detection, sound sensors for baby-cry detection, and a DHT11 sensor for continuous temperature monitoring, with automated alerts for abnormal conditions.",
    tools: ["IoT", "PIR Sensors", "Sound Sensors", "DHT11", "Arduino/Raspberry Pi — TODO"],
    outcome:
      "A functional real-time surveillance prototype demonstrating sensor fusion for remote healthcare monitoring.",
    image: px(39459348),
  },
  {
    title: "EMG Muscle Sensor Module with Arduino",
    category: "Biomedical Signal Processing",
    description:
      "A biomedical signal-acquisition system to capture and analyze muscle activity using EMG sensors and Arduino.",
    problem:
      "Surface EMG signals are low-amplitude and noise-prone — clean acquisition is essential for meaningful muscle-activity analysis.",
    approach:
      "Designed an acquisition chain using surface electrodes and Arduino to capture raw EMG signals from muscle contractions and visualize activation patterns.",
    tools: ["Arduino", "EMG Sensors", "Surface Electrodes", "Signal Conditioning"],
    outcome:
      "Studied muscle-activation patterns applicable to rehabilitation and assistive-device applications.",
    image: px(5875565),
  },
  {
    title: "MaskCalc — Embedded Dual-Function Device",
    category: "Embedded Firmware",
    description:
      "A dual-function embedded system built on the Raspberry Pi Pico microcontroller.",
    problem:
      "A compact keypad-driven device needed to switch between a calculator mode and a private-note mode.",
    approach:
      "Implemented keypad-based mode selection and two distinct functional modes on the Raspberry Pi Pico.",
    tools: ["Raspberry Pi Pico", "Embedded C", "Keypad Interface"],
    outcome:
      "Working prototype demonstrating mode switching and dual-purpose embedded functionality.",
    image: px(10987574),
  },
  {
    title: "Tumor Detection Using MATLAB",
    category: "Medical Image Processing",
    description:
      "An MRI image-processing workflow for tumor segmentation and target detection implemented in MATLAB.",
    problem:
      "Manual review of MRI scans is time-consuming; automated segmentation can assist in identifying tumor regions.",
    approach:
      "Applied MATLAB-based image-processing techniques — filtering, segmentation, and morphological analysis — to detect and isolate tumor targets in MRI images.",
    tools: ["MATLAB", "MRI Images", "Image Segmentation"],
    outcome:
      "A reproducible processing workflow demonstrating tumor-region detection on medical images.",
    image: px(7089021),
  },
];
