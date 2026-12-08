import { Award } from "lucide-react";
import { asset } from "../../utils/assets";
import { certifications } from "../../utils/data";

const typeLabel = { certification: "Certification", training: "Training", language: "Language" } as const;

const styles = {
  page: {
    card: "card flex items-center gap-4 p-4",
    type: "text-muted",
    sub: "text-muted",
    chip: "chip",
    label: "label flex items-center gap-2",
  },
  navy: {
    card: "flex items-center gap-4 rounded-lg border border-white/15 bg-white/[0.05] p-4",
    type: "text-mist",
    sub: "text-mist",
    chip: "inline-flex items-center rounded-full border border-white/20 px-2.5 py-1 text-xs text-white/90",
    label: "mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-mist",
  },
} as const;

/** Certification cards with vendor logos. Logos are trademarks of their respective owners and identify the credential issuer or technology. */
export function CertificationBadges({ variant = "page" }: { variant?: "page" | "navy" }) {
  const s = styles[variant];
  const featured = certifications.filter((item) => item.logo);
  const more = certifications.filter((item) => !item.logo);

  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((item) => (
          <li key={item.id} className={s.card}>
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-lg bg-white p-2.5 ring-1 ring-black/10">
              <img src={asset(item.logo as string)} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
            </span>
            <span className="min-w-0">
              <span className={`block font-mono text-[10px] uppercase tracking-wider ${s.type}`}>{typeLabel[item.type]}</span>
              <span className="block text-sm font-semibold leading-snug">{item.name}</span>
              {item.issuer && <span className={`block text-xs ${s.sub}`}>{item.issuer}</span>}
            </span>
          </li>
        ))}
      </ul>

      {more.length > 0 && (
        <div className="mt-6">
          <p className={s.label}><Award size={14} aria-hidden="true" /> Additional training</p>
          <ul className="flex flex-wrap gap-2">
            {more.map((item) => <li key={item.id} className={s.chip}>{item.name}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
