import { Github, Linkedin } from "lucide-react";
import { person } from "../../utils/data";

interface ProfileLinksProps {
  /** "icons" renders compact icon buttons (hero); "labelled" renders icon + text links. */
  variant?: "icons" | "labelled";
  className?: string;
}

/** LinkedIn and GitHub links from the master profile. Renders nothing if neither is set. */
export function ProfileLinks({ variant = "icons", className = "" }: ProfileLinksProps) {
  const items = [
    { href: person.links.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: person.links.github, label: "GitHub", Icon: Github },
  ].filter((item): item is { href: string; label: string; Icon: typeof Linkedin } => Boolean(item.href));

  if (items.length === 0) return null;

  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <li key={label}>
          {variant === "icons" ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} profile (opens in a new tab)`}
              title={label}
              className="grid h-11 w-11 place-items-center rounded border border-white/30 text-white transition hover:-translate-y-0.5 hover:border-sky hover:text-sky"
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          ) : (
            <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-sky hover:underline">
              <Icon size={16} aria-hidden="true" /> {label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
