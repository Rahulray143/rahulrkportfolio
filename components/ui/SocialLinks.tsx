import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { personal } from "@/data/personal";
import { cn } from "@/lib/utils";

const iconBtn =
  "inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-teal hover:text-teal dark:border-night-line dark:text-slate-300 dark:hover:border-teal dark:hover:text-teal";

export default function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {personal.linkedin ? (
        <a
          href={personal.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className={iconBtn}
        >
          <LinkedinIcon size={18} />
        </a>
      ) : null}
      {personal.github ? (
        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className={iconBtn}
        >
          <GithubIcon size={18} />
        </a>
      ) : null}
      <a
        href={`mailto:${personal.email}`}
        aria-label="Send email"
        className={iconBtn}
      >
        <Mail size={18} />
      </a>
    </div>
  );
}
