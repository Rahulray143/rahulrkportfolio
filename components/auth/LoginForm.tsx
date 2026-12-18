"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, ArrowLeft, GraduationCap, Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

const inputCls =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 outline-none transition-colors focus:border-teal focus:ring-2 focus:ring-teal/20 dark:border-night-line dark:bg-night dark:text-slate-100 dark:placeholder:text-slate-500";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "info">("idle");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  function switchMode(next: "login" | "signup") {
    setMode(next);
    setStatus("idle");
    setError("");
    setInfo("");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setError("");
    setInfo("");

    const supabase = createClient();

    if (mode === "signup") {
      const { data, error: authError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/login`,
        },
      });
      if (authError) {
        setStatus("error");
        setError(authError.message);
        return;
      }
      // If email confirmation is disabled, a session exists immediately
      if (data.session) {
        const next = searchParams.get("next");
        router.push(next && next.startsWith("/") ? next : "/notes");
        router.refresh();
        return;
      }
      setStatus("info");
      setInfo(
        "Account created! Check your email to confirm your address, then sign in."
      );
      setMode("login");
      return;
    }

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (authError) {
      setStatus("error");
      setError(
        authError.message === "Invalid login credentials"
          ? "Invalid email or password."
          : authError.message
      );
      return;
    }

    const next = searchParams.get("next");
    router.push(next && next.startsWith("/") ? next : "/notes");
    router.refresh();
  }

  return (
    <div className="w-full max-w-md">
      <div className="rounded-2xl border border-line bg-white p-7 shadow-sm sm:p-9 dark:border-night-line dark:bg-night-raise">
        <div className="mb-7 text-center">
          <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-soft text-teal dark:bg-night-line dark:text-teal-soft">
            <Lock size={24} />
          </span>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-navy dark:text-white">
            {mode === "login" ? "Authorized Access" : "Create Account"}
          </h1>
          <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-ink-soft dark:text-slate-400">
            <GraduationCap size={14} className="text-teal" />
            {mode === "login"
              ? "Sign in to view exam notes & mock tests"
              : "Register to access exam notes & mock tests"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-soft dark:text-slate-400"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputCls}
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-soft dark:text-slate-400"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={inputCls}
            />
          </div>

          {status === "error" && (
            <p className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              {error}
            </p>
          )}

          {status === "info" && (
            <p className="flex items-start gap-2 rounded-xl border border-teal/30 bg-teal-soft/60 px-4 py-3 text-sm text-teal dark:border-teal/30 dark:bg-night-line">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              {info}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-navy disabled:cursor-not-allowed disabled:opacity-60 dark:hover:bg-teal-soft dark:hover:text-navy"
          >
            {status === "loading" ? (
              <>
                <Loader2 size={16} className="animate-spin" />{" "}
                {mode === "login" ? "Signing in…" : "Creating account…"}
              </>
            ) : mode === "login" ? (
              "Sign In"
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-ink-soft dark:text-slate-400">
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => switchMode(mode === "login" ? "signup" : "login")}
            className="font-semibold text-teal transition-colors hover:underline"
          >
            {mode === "login" ? "Create one" : "Sign in"}
          </button>
        </p>

        <p className="mt-4 text-center text-xs leading-relaxed text-ink-soft dark:text-slate-500">
          {mode === "login"
            ? "Access is restricted to authorized users. Accounts are provisioned by the site administrator via Supabase, or you can self-register."
            : "Your account will need email confirmation before first sign-in (if enabled in Supabase)."}
        </p>
      </div>

      <Link
        href="/#home"
        className="mt-6 flex items-center justify-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-teal dark:text-slate-400"
      >
        <ArrowLeft size={14} /> Back to portfolio
      </Link>
    </div>
  );
}
