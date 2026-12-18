import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "mb-12 max-w-2xl md:mb-16",
        align === "center" && "mx-auto text-center"
      )}
    >
      <p
        className={cn(
          "mb-3 text-xs font-semibold uppercase tracking-[0.2em]",
          dark ? "text-teal-soft" : "text-teal"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl",
          dark ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed md:text-lg",
            dark ? "text-slate-300/80" : "text-ink-soft"
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
