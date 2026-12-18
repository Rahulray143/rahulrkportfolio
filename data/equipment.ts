/**
 * Medical technologies explored — these represent areas of knowledge and
 * professional interest, NOT verified hands-on experience.
 * Images are Pexels stock photography (free license).
 */
export type EquipmentItem = {
  name: string;
  category: string;
  description: string;
  principle: string;
  relevance: string;
  image: string;
};

const px = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const equipment: EquipmentItem[] = [
  {
    name: "Patient Monitoring Systems",
    category: "Monitoring",
    description:
      "Multi-parameter monitors that continuously track vital signs — heart rate, blood pressure, SpO₂, respiratory rate, and temperature — and alarm clinicians to changes.",
    principle:
      "Acquires physiological signals via electrodes and transducers, processes them in real time, and presents trends and waveforms on a central display.",
    relevance:
      "Core clinical engineering territory: uptime, alarm management, sensor integrity, and clinical usability all depend on biomedical engineering rigor.",
    image: px(13697732),
  },
  {
    name: "ECG / EKG Machines",
    category: "Diagnostics",
    description:
      "Electrocardiographs that record the heart's electrical activity through surface electrodes to detect arrhythmias, ischemia, and conduction abnormalities.",
    principle:
      "Measures millivolt-level potential differences across the body and reconstructs the cardiac electrical axis as waveform traces.",
    relevance:
      "A foundational biomedical instrument — understanding lead placement, signal conditioning, and artifact rejection is essential.",
    image: px(5875565),
  },
  {
    name: "Defibrillators & AEDs",
    category: "Therapeutics",
    description:
      "Devices that deliver controlled electrical shocks to restore normal cardiac rhythm during life-threatening arrhythmias like ventricular fibrillation.",
    principle:
      "Analyze the cardiac rhythm, decide shockability, charge a high-voltage capacitor bank, and deliver a synchronized or unsynchronized shock through pads.",
    relevance:
      "Safety-critical systems where hardware reliability, energy delivery accuracy, and fail-safe design are non-negotiable.",
    image: px(8943271),
  },
  {
    name: "Ultrasound Systems",
    category: "Imaging",
    description:
      "Non-invasive imagers that use high-frequency sound waves to visualize soft tissue, blood flow, and fetal development in real time.",
    principle:
      "Transducers emit pulses and receive echoes; time-of-flight and Doppler shifts are reconstructed into anatomical images.",
    relevance:
      "Combines analog front-ends, digital beamforming, and signal processing — a rich intersection of physics and engineering.",
    image: px(7089029),
  },
  {
    name: "X-Ray Imaging Equipment",
    category: "Imaging",
    description:
      "Radiography systems that pass ionizing radiation through the body to produce projection images of bones, lungs, and dense structures.",
    principle:
      "An X-ray tube generates a beam; differential attenuation through tissue is captured by digital detectors to form the image.",
    relevance:
      "Involves radiation safety, generator calibration, and imaging chain maintenance — critical clinical engineering responsibilities.",
    image: px(7617601),
  },
  {
    name: "MRI & CT Scanners",
    category: "Imaging",
    description:
      "Advanced tomographic systems: MRI uses strong magnetic fields and radio waves; CT uses rotating X-ray sources to produce cross-sectional images.",
    principle:
      "MRI detects hydrogen spin resonance signals; CT reconstructs attenuation profiles from projections taken at many angles.",
    relevance:
      "Among the most complex medical devices — superconducting magnets, cryogenics, and reconstruction pipelines demand deep engineering knowledge.",
    image: px(7089017),
  },
  {
    name: "Mechanical Ventilators",
    category: "Life Support",
    description:
      "Devices that assist or replace spontaneous breathing, delivering controlled volumes or pressures of gas to patients who cannot breathe independently.",
    principle:
      "Precision pneumatic and electronic control regulates gas flow, pressure, and timing to match prescribed ventilation modes.",
    relevance:
      "Demanding accuracy, sterility, and alarm design — ventilator performance directly determines patient survival.",
    image: px(8943342),
  },
  {
    name: "Infusion & Syringe Pumps",
    category: "Drug Delivery",
    description:
      "Precision fluid delivery systems that administer medications, nutrients, and fluids at controlled, programmable rates.",
    principle:
      "Stepper or servo-driven mechanisms displace precise fluid volumes; flow sensors and occlusion detectors ensure safe delivery.",
    relevance:
      "Small errors in delivery can be critical — these devices exemplify precision mechatronics in healthcare.",
    image: px(28318746),
  },
  {
    name: "Pulse Oximeters",
    category: "Monitoring",
    description:
      "Compact sensors that estimate arterial oxygen saturation (SpO₂) and pulse rate by analyzing light absorption through tissue.",
    principle:
      "Two wavelengths of light (red and infrared) are absorbed differently by oxygenated vs. deoxygenated hemoglobin; the ratio yields SpO₂.",
    relevance:
      "A beautiful example of photoplethysmography — simple physics, sophisticated signal processing, and clinical impact.",
    image: px(10987574),
  },
  {
    name: "Laboratory Analyzers",
    category: "Diagnostics",
    description:
      "Automated systems that perform blood, urine, and other sample analyses — chemistry, hematology, and immunoassays at clinical throughput.",
    principle:
      "Combine fluidics, optics, reagents, and detectors to measure analytes with high precision and minimal human handling.",
    relevance:
      "The backbone of diagnostic medicine — analyzer downtime directly impacts patient care decisions.",
    image: px(8442112),
  },
  {
    name: "Electrosurgical Units",
    category: "Therapeutics",
    description:
      "High-frequency generators used in surgery to cut and coagulate tissue using controlled electrical energy.",
    principle:
      "Radio-frequency current heats tissue at the electrode tip; return-electrode monitoring prevents patient burns.",
    relevance:
      "Requires careful isolation, leakage-current management, and fail-safe circuitry — a study in medical electrical safety.",
    image: px(6627595),
  },
  {
    name: "ICU & Ward Equipment Sets",
    category: "Clinical Environment",
    description:
      "The integrated ecosystem of beds, monitors, pumps, and support devices that makes up modern critical care spaces.",
    principle:
      "Interoperability, centralized alarming, and biomedical information networks connect devices into a coherent clinical system.",
    relevance:
      "Clinical engineering views the ICU as a system of systems — reliability and integration are the real challenge.",
    image: px(39459348),
  },
];
