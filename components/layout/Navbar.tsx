"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut, Menu, Moon, Sun, User, X } from "lucide-react";
import { personal } from "@/data/personal";
import { cn } from "@/lib/utils";
import { useTheme } from "./ThemeProvider";
import { createClient } from "@/lib/supabase/client";

const links = [
  { hash: "#home", href: "/#home", label: "Home" },
  { hash: "#about", href: "/#about", label: "About" },
  { hash: "#education", href: "/#education", label: "Education" },
  { hash: "#experience", href: "/#experience", label: "Experience" },
  { hash: "#skills", href: "/#skills", label: "Skills" },
  { hash: "#equipment", href: "/#equipment", label: "Medical Equipment" },
  { hash: "#projects", href: "/#projects", label: "Projects" },
  { hash: "#certifications", href: "/#certifications", label: "Certifications" },
  { hash: "/notes", href: "/notes", label: "Notes" },
  { hash: "#contact", href: "/#contact", label: "Contact" },
];

const supabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("/#home");
  const [open, setOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState(!supabaseConfigured);
  const { theme, toggle } = useTheme();
  const router = useRouter();

  useEffect(() => {
    if (!supabaseConfigured) return;
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      setUserEmail(data.user?.email ?? null);
      setAuthReady(true);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUserEmail(null);
    router.push("/#home");
    router.refresh();
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      let current = "/#home";
      for (const link of links) {
        if (!link.hash.startsWith("#")) continue;
        const el = document.querySelector(link.hash);
        if (el && el.getBoundingClientRect().top <= 140) current = link.href;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-line bg-paper/90 backdrop-blur-md dark:border-night-line dark:bg-night/90"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/#home" className="flex items-center">
          {/* light theme logo */}
          <Image
            src={personal.logoLight}
            alt={`${personal.name} logo`}
            width={120}
            height={40}
            priority
            className="h-9 w-auto object-contain sm:h-10 dark:hidden"
          />
          {/* dark theme logo */}
          <Image
            src={personal.logo}
            alt={`${personal.name} logo`}
            width={120}
            height={40}
            priority
            className="hidden h-9 w-auto object-contain sm:h-10 dark:block"
          />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "rounded-full px-3 py-2 text-[13px] font-medium transition-colors",
                  active === link.href
                    ? "bg-teal-soft text-teal dark:bg-night-raise dark:text-teal-soft"
                    : "text-ink-soft hover:text-navy dark:text-slate-400 dark:hover:text-white"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {authReady && supabaseConfigured && (
            userEmail ? (
              <button
                onClick={handleSignOut}
                aria-label={`Signed in as ${userEmail} — sign out`}
                title={userEmail}
                className="flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-[13px] font-medium text-ink-soft transition-colors hover:border-teal hover:text-teal dark:border-night-line dark:text-slate-300"
              >
                <LogOut size={14} />
                <span className="hidden max-w-[120px] truncate sm:inline">
                  {userEmail}
                </span>
              </button>
            ) : (
              <Link
                href="/login"
                className="flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-[13px] font-medium text-ink-soft transition-colors hover:border-teal hover:text-teal dark:border-night-line dark:text-slate-300"
              >
                <User size={14} />
                <span className="hidden sm:inline">Sign in</span>
              </Link>
            )
          )}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-teal hover:text-teal dark:border-night-line dark:text-slate-300"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Link
            href="/cv"
            className="hidden rounded-full bg-navy px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-teal sm:inline-flex"
          >
            Resume
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-navy dark:border-night-line dark:text-white lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-b border-line bg-paper lg:hidden dark:border-night-line dark:bg-night"
          >
            <ul className="space-y-1 px-4 py-4">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-lg px-3 py-2.5 text-sm font-medium",
                      active === link.href
                        ? "bg-teal-soft text-teal dark:bg-night-raise dark:text-teal-soft"
                        : "text-ink-soft dark:text-slate-300"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/cv"
                  onClick={() => setOpen(false)}
                  className="block rounded-full bg-navy px-4 py-2.5 text-center text-sm font-semibold text-white dark:bg-teal"
                >
                  Resume
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
