import { ChevronDown } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { Project } from "../../types/career";
import { achievementsForProject, companyName, employmentById, resolveIds, technologyById } from "../../utils/data";
import { formatRange } from "../../utils/format";
import { EnrichmentNote } from "../common/EnrichmentNote";

interface ProjectCardProps {
  project: Project;
  defaultOpen?: boolean;
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="label">{label}</dt>
      <dd className="text-sm leading-relaxed">{children}</dd>
    </div>
  );
}

export function ProjectCard({ project, defaultOpen = false }: ProjectCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const employment = employmentById.get(project.employmentId);
  const technologies = resolveIds(technologyById, project.technologyIds);
  const achievements = achievementsForProject(project.id);
  const panelId = `project-panel-${project.id}`;

  return (
    <article id={`project-${project.id}`} className="card flex flex-col p-5 sm:p-6">
      <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
        {project.organization}
        {employment && <> · {companyName(employment)} · {formatRange(employment.startDate, employment.endDate)}</>}
      </p>
      <h3 className="mt-2 font-display text-xl font-semibold leading-snug">{project.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{project.businessChallenge}</p>

      {technologies.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {technologies.map((technology) => <li key={technology.id} className="chip">{technology.name}</li>)}
        </ul>
      )}

      <button
        type="button"
        className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-accent hover:underline"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Hide case study" : "Read case study"}
        <ChevronDown size={16} aria-hidden="true" className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <dl id={panelId} className="mt-5 grid gap-5 border-t border-line/10 pt-5">
          <Field label="My role">{project.myRole}</Field>
          <Field label="Solution approach">{project.solutionApproach}</Field>
          <Field label="Business impact">{project.businessImpact ?? <EnrichmentNote>Business impact is not yet documented.</EnrichmentNote>}</Field>
          <Field label="Key achievements">
            {achievements.length > 0 ? (
              <ul className="grid gap-1.5">{achievements.map((achievement) => <li key={achievement.id}>{achievement.title}</li>)}</ul>
            ) : (
              <EnrichmentNote>No achievements have been recorded for this project yet.</EnrichmentNote>
            )}
          </Field>
          <Field label="Lessons learned">{project.lessonsLearned ?? <EnrichmentNote>Lessons learned have not been documented yet.</EnrichmentNote>}</Field>
        </dl>
      )}
    </article>
  );
}
