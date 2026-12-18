import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, FileText, MapPin } from "lucide-react";
import { heroInfo, personal } from "@/data/personal";
import Reveal from "@/components/ui/Reveal";
import SocialLinks from "@/components/ui/SocialLinks";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-paper pt-16 dark:bg-night"
    >
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-teal-soft/60 blur-3xl dark:bg-teal/10"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-8 lg:pb-28 lg:pt-20">
        {/* Left — copy (below image on mobile) */}
        <div className="order-last lg:order-none">
          <Reveal>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-4 py-1.5 dark:border-night-line dark:bg-night-raise">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
              </span>
              <span className="text-xs font-semibold text-ink-soft dark:text-slate-300">
                {personal.availability}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 text-sm font-medium uppercase tracking-[0.18em] text-teal">
              Hello, I&apos;m {personal.name}
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-6xl dark:text-white">
              Biomedical
              <br />
              Engineer<span className="text-teal">.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft dark:text-slate-300 sm:text-lg">
              {personal.tagline} I work at the intersection of medical
              technology, instrumentation, and clinical practice — with a focus
              on medical equipment, healthcare systems, and engineering
              solutions that genuinely improve patient care.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="#about"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-navy hover:shadow-lg dark:hover:bg-night-raise"
              >
                Explore My Journey
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/cv"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal dark:border-night-line dark:bg-night-raise dark:text-white"
              >
                <FileText size={16} />
                View Resume
              </Link>
            </div>
            <SocialLinks className="mt-7" />
          </Reveal>
        </div>

        {/* Right — profile portrait (on top on mobile) */}
        <Reveal delay={0.2} y={32} className="order-first lg:order-none">
          <div className="relative">
            {/* portrait card — aspect ratio matches the source image (1050×1178) */}
            <div className="relative mx-auto aspect-[1050/1178] w-full max-w-xs overflow-hidden rounded-2xl border border-line shadow-2xl shadow-navy/15 sm:max-w-sm lg:max-w-md dark:border-night-line">
              <Image
                src={personal.profileImage}
                alt={personal.profileImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/25 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="inline-block rounded-full bg-teal px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-white">
                  {personal.title}
                </span>
                <h2 className="mt-2.5 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  {personal.name}
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-300">
                  <MapPin size={14} className="text-teal-soft" />
                  {personal.location}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* info strip */}
      <div className="relative border-t border-line bg-white/60 dark:border-night-line dark:bg-night-raise/40">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden sm:grid-cols-4 lg:px-8">
          {heroInfo.map((item) => (
            <div
              key={item.label}
              className="border-line px-4 py-5 dark:border-night-line sm:px-8"
            >
              <dt className="text-[11px] font-semibold uppercase tracking-[0.15em] text-ink-soft dark:text-slate-400">
                {item.label}
              </dt>
              <dd className="mt-1.5 font-display text-sm font-semibold text-navy dark:text-white">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 text-ink-soft transition-colors hover:text-teal lg:block dark:text-slate-400"
      >
        <ArrowDown size={20} className="animate-bounce" />
      </a>
    </section>
  );
}
