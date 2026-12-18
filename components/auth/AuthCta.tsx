"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookMarked } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const supabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function AuthCta({
  notes,
  tests,
}: {
  notes: number;
  tests: number;
}) {
  const [user, setUser] = useState<boolean | null>(supabaseConfigured ? null : true);

  useEffect(() => {
    if (!supabaseConfigured) return;
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      setUser(Boolean(data.user));
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(Boolean(session?.user));
    });
    return () => subscription.unsubscribe();
  }, []);

  // Hidden until auth state resolves, and hidden entirely when signed in
  if (user !== false) return null;

  return (
    <Link
      href="/login?next=/notes"
      className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal dark:bg-teal dark:hover:bg-teal-soft dark:hover:text-navy"
    >
      <BookMarked size={15} /> Sign in to access {notes} notes &amp; {tests} mock tests
      <ArrowRight size={14} />
    </Link>
  );
}
