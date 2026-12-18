"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUp, HeartPulse } from "lucide-react";
import { personal } from "@/data/personal";

const nav = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#education", label: "Education" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#equipment", label: "Equipment" },
  { href: "/#projects", label: "Projects" },
  { href: "/#certifications", label: "Certifications" },
  { href: "/notes", label: "Notes & Mock Tests" },
  { href: "/#contact", label: "Contact" },
];

const subscribe = () => () => {};
const getYearSnapshot = () => new Date().getFullYear();
const getYearServerSnapshot = () => null;

export default function Footer() {
  const year = useSyncExternalStore(
    subscribe,
    getYearSnapshot,
    getYearServerSnapshot
  );
  return (
    <footer className="border-t border-line bg-navy-deep text-slate-300 dark:border-night-line">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal text-white">
                <HeartPulse size={18} />
              </span>
              <span className="font-display text-sm font-bold text-white">
                {personal.name}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {personal.title} — connecting engineering, medical technology, and
              healthcare innovation. Built with care for the people behind the
              machines.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-sm sm:grid-cols-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-teal-soft"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-sm">
            <p className="text-slate-500">Get in touch</p>
            <a
              href={`mailto:${personal.email}`}
              className="mt-1.5 inline-block font-medium text-white transition-colors hover:text-teal-soft"
            >
              {personal.email}
            </a>
            <p className="mt-1 text-slate-500">{personal.location}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {year ?? ""} {personal.name}. All rights reserved.</p>
          <Link
            href="/#home"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-slate-300 transition-colors hover:border-teal hover:text-teal-soft"
          >
            <ArrowUp size={14} /> Back to top
          </Link>
        </div>
      </div>
    </footer>
  );
}
