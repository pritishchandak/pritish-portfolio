import { personas } from "../../utils/data";
import { Icon } from "../common/Icon";

interface PersonaSelectorProps {
  value: string;
  onSelect: (personaId: string) => void;
  layout?: "list" | "grid";
}

/** "Explore my experience as" selector. Designed for navy backgrounds. */
export function PersonaSelector({ value, onSelect, layout = "list" }: PersonaSelectorProps) {
  return (
    <div role="group" aria-labelledby="persona-selector-label">
      <p id="persona-selector-label" className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky">
        Explore my experience as
      </p>
      <div className={`mt-3 grid gap-2 ${layout === "grid" ? "sm:grid-cols-2 lg:grid-cols-3" : ""}`}>
        {personas.map((persona) => {
          const selected = persona.id === value;
          return (
            <button
              key={persona.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(persona.id)}
              className={`flex min-h-[48px] items-center gap-3 rounded border px-3.5 py-2.5 text-left text-sm font-medium transition ${
                selected ? "border-sky bg-sky text-navy" : "border-white/20 bg-white/[0.04] text-white hover:border-sky/70 hover:bg-white/10"
              }`}
            >
              <Icon name={persona.icon} size={18} className="shrink-0" />
              {persona.shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
