import { ChevronDown, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import type { Employment } from "../../types/career";
import {
  achievementsForEmployment,
  companyById,
  industriesOf,
  projectsForEmployment,
  resolveIds,
  technologyById,
} from "../../utils/data";
import { formatDuration, formatRange } from "../../utils/format";
import { EnrichmentNote } from "../common/EnrichmentNote";

interface ExperienceCardProps {
  employment: Employment;
  expanded: boolean;
  onToggle: () => void;
}

export function ExperienceCard({ employment, expanded, onToggle }: ExperienceCardProps) {
  const company = companyById.get(employment.companyId);
  const role = employment.roles[0];
  const projects = projectsForEmployment(employment.id);
  const achievements = achievementsForEmployment(employment.id);
  const technologies = resolveIds(technologyById, employment.technologyIds);
  const panelId = `experience-${employment.id}`;

  return (
    <article className="card overflow-hidden">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          aria-controls={panelId}
          className="flex w-full items-start justify-between gap-4 p-5 text-left hover:bg-surface2/60 sm:p-6"
        >
          <span>
            <span className="block font-display text-xl font-semibold">{company?.name}</span>
            <span className="mt-1 block text-sm font-medium text-accent">
              {role.title}{role.focus ? ` — ${role.focus}` : ""}
            </span>
            <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
              <span className="font-mono">{formatRange(employment.startDate, employment.endDate)} · {formatDuration(employment.startDate, employment.endDate)}</span>
              <span className="inline-flex items-center gap-1"><MapPin size={12} aria-hidden="true" />{employment.location}</span>
            </span>
          </span>
          <ChevronDown size={20} aria-hidden="true" className={`mt-1 shrink-0 text-muted transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
      </h3>

      {expanded && (
        <div id={panelId} className="grid gap-6 border-t border-line/10 p-5 sm:p-6">
          {company?.unit && <p className="text-sm text-muted">{company.unit}</p>}
          <p className="leading-relaxed">{employment.summary}</p>

          <div>
            <h4 className="label">Industry</h4>
            <ul className="flex flex-wrap gap-2">
              {industriesOf(employment).map((name) => <li key={name} className="chip">{name}</li>)}
            </ul>
          </div>

          <div>
            <h4 className="label">Responsibilities &amp; contributions</h4>
            <ul className="grid gap-2.5 text-sm leading-relaxed">
              {employment.responsibilities.map((item) => (
                <li key={item.text} className="relative pl-5 before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent">
                  {item.text}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="label">Technologies</h4>
            {technologies.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {technologies.map((technology) => <li key={technology.id} className="chip chip-accent">{technology.name}</li>)}
              </ul>
            ) : (
              <EnrichmentNote>Technologies for this role are not itemised in the source CVs.</EnrichmentNote>
            )}
          </div>

          <div>
            <h4 className="label">Projects</h4>
            {projects.length > 0 ? (
              <ul className="grid gap-1.5 text-sm">
                {projects.map((project) => (
                  <li key={project.id}>
                    <Link to={`/projects#project-${project.id}`} className="text-accent hover:underline">{project.title}</Link>
                    <span className="text-muted"> — {project.organization}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <EnrichmentNote>No project case studies have been documented for this role yet.</EnrichmentNote>
            )}
          </div>

          <div>
            <h4 className="label">Achievements</h4>
            {achievements.length > 0 ? (
              <ul className="grid gap-1.5 text-sm">
                {achievements.map((achievement) => <li key={achievement.id}>{achievement.title}</li>)}
              </ul>
            ) : (
              <EnrichmentNote>No achievements have been documented for this role yet.</EnrichmentNote>
            )}
          </div>

          <div>
            <h4 className="label">Business impact</h4>
            {employment.businessImpact.length > 0 ? (
              <ul className="grid gap-1.5 text-sm">
                {employment.businessImpact.map((impact) => <li key={impact}>{impact}</li>)}
              </ul>
            ) : (
              <EnrichmentNote>Business-impact outcomes and metrics are not yet documented for this role.</EnrichmentNote>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
