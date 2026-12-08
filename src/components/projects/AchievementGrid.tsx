import { Award, Handshake, ShieldCheck, Trophy, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { AchievementType } from "../../types/career";
import { achievements, companyName, employmentById, projectById } from "../../utils/data";

const types: { type: AchievementType; label: string; icon: LucideIcon }[] = [
  { type: "delivery", label: "Delivery", icon: Trophy },
  { type: "governance", label: "Governance", icon: ShieldCheck },
  { type: "leadership", label: "Leadership", icon: Users },
  { type: "recognition", label: "Recognition", icon: Award },
  { type: "community", label: "Community", icon: Handshake },
];

export function AchievementGrid() {
  return (
    <div className="grid gap-8">
      {types.map(({ type, label, icon: TypeIcon }) => {
        const items = achievements.filter((achievement) => achievement.type === type);
        if (items.length === 0) return null;
        return (
          <section key={type} aria-labelledby={`achievements-${type}`}>
            <h3 id={`achievements-${type}`} className="mb-3 flex items-center gap-2 font-display text-xl font-semibold">
              <TypeIcon size={20} aria-hidden="true" className="text-accent" /> {label}
            </h3>
            <ul className="grid gap-3 md:grid-cols-2">
              {items.map((achievement) => {
                const employment = achievement.employmentId ? employmentById.get(achievement.employmentId) : undefined;
                const project = achievement.projectId ? projectById.get(achievement.projectId) : undefined;
                return (
                  <li key={achievement.id} className="card p-5">
                    <p className="font-semibold leading-snug">{achievement.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{achievement.description}</p>
                    {(employment || project) && (
                      <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-muted">
                        {[employment ? companyName(employment) : null, project?.title].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
