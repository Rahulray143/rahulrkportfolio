"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ScanLine, Wrench, X } from "lucide-react";
import { equipment, type EquipmentItem } from "@/data/equipment";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function MedicalEquipment() {
  const [selected, setSelected] = useState<EquipmentItem | null>(null);

  return (
    <section id="equipment" className="scroll-mt-20 bg-white py-20 md:py-28 dark:bg-night">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Medical Technologies"
          title="Medical Technologies I Explore."
          description="A curated gallery of the devices and systems that define modern healthcare — the equipment I study, observe, and aspire to work with as a biomedical engineer. These represent areas of knowledge and professional interest."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {equipment.map((item, i) => (
            <Reveal key={item.name} delay={(i % 3) * 0.07}>
              <button
                onClick={() => setSelected(item)}
                className="group relative block h-72 w-full overflow-hidden rounded-2xl border border-line text-left transition-all hover:border-teal/50 hover:shadow-xl dark:border-night-line"
                aria-label={`View details for ${item.name}`}
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/40 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="inline-block rounded-full bg-teal/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-white">
                    {item.name}
                  </h3>
                </div>

                <span className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                  <ScanLine size={16} />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-end justify-center bg-navy-deep/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl dark:bg-night-raise"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 rounded-full bg-navy-deep/60 p-2 text-white backdrop-blur transition-colors hover:bg-navy-deep"
              >
                <X size={18} />
              </button>

              <div className="relative h-56 sm:h-64">
                <Image
                  src={selected.image}
                  alt={selected.name}
                  fill
                  sizes="(max-width: 672px) 100vw, 672px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night-raise to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="rounded-full bg-teal px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    {selected.category}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {selected.name}
                  </h3>
                </div>
              </div>

              <div className="space-y-5 p-6 sm:p-8">
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-teal">
                    Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-slate-300">
                    {selected.description}
                  </p>
                </div>
                <div>
                  <h4 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-teal">
                    <Wrench size={12} /> Operating Principle
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-slate-300">
                    {selected.principle}
                  </p>
                </div>
                <div className="rounded-xl border border-teal/20 bg-teal-soft/50 p-4 dark:border-teal/20 dark:bg-night-line/50">
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-teal">
                    Biomedical Engineering Relevance
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-slate-300">
                    {selected.relevance}
                  </p>
                </div>
                <p className="text-[11px] leading-relaxed text-ink-soft/70 dark:text-slate-500">
                  Note: this entry represents an area of study and professional
                  interest — not a claim of hands-on clinical experience.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
