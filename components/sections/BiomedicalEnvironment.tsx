import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import EcgWaveform from "@/components/ui/EcgWaveform";

const px = (id: number, w = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const scenes = [
  {
    src: px(8439061),
    alt: "Engineer supervising advanced medical equipment",
    title: "Device Testing",
    caption: "Validating performance before devices reach the bedside.",
  },
  {
    src: px(6627595),
    alt: "Technician adjusting medical equipment controls",
    title: "Clinical Engineering",
    caption: "Calibration, maintenance, and uptime in real care environments.",
  },
  {
    src: px(39459348),
    alt: "Intensive care unit with monitoring equipment",
    title: "Critical Care Systems",
    caption: "Where reliability engineering meets life-or-death stakes.",
  },
  {
    src: px(8442539),
    alt: "Medical practitioner working with equipment",
    title: "Healthcare Technology",
    caption: "Bridging the gap between engineers and clinicians.",
  },
];

export default function BiomedicalEnvironment() {
  return (
    <section className="relative overflow-hidden bg-navy-deep py-20 text-white md:py-28">
      <EcgWaveform className="absolute inset-x-0 top-0 h-24 w-full text-teal/20" stroke="#5ec4c9" />
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          eyebrow="The Intersection"
          title="Where Engineering Meets Healthcare."
          description="Biomedical engineering is not a textbook subject — it is the discipline of making technology safe, reliable, and human-centered inside the world's most demanding workplaces: hospitals and clinics."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {scenes.map((scene, i) => (
            <Reveal key={scene.title} delay={i * 0.08}>
              <figure className="group relative h-80 overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={scene.src}
                  alt={scene.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/20 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-soft">
                    {scene.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-snug text-slate-200">
                    {scene.caption}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm md:flex-row md:items-center md:p-9">
            <div className="max-w-xl">
              <h3 className="font-display text-xl font-bold md:text-2xl">
                The engineer&apos;s role in the clinical workflow
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                From equipment procurement and acceptance testing to preventive
                maintenance, incident investigation, and technology adoption —
                biomedical engineers protect both patients and budgets.
              </p>
            </div>
            <a
              href="#equipment"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-soft hover:text-navy"
            >
              Explore the Technologies <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
