import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { CareerPersona } from "../../types/career";
import {
  achievementById,
  companyName,
  employmentsForPersona,
  orderedSkills,
  primaryRole,
  projectById,
  resolveIds,
  resumeForPersona,
} from "../../utils/data";
import { formatRange } from "../../utils/format";
import { Icon } from "../common/Icon";
import { ResumeButton } from "../resumes/ResumeButton";

interface PersonaPanelProps {
  persona: CareerPersona;
  showPageLink?: boolean;
}

/** Everything that changes when the visitor selects a career perspective. Derived entirely from the master data. */
export function PersonaPanel({ persona, showPageLink = true }: PersonaPanelProps) {
  const { highlighted, others } = orderedSkills(persona);
  const featured = resolveIds(projectById, persona.featuredProjectIds);
  const achievements = resolveIds(achievementById, persona.achievementIds);
  const experience = employmentsForPersona(persona);

  return (
    <div aria-live="polite" className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="inline-flex items-center gap-2 eyebrow">
          <Icon name={persona.icon} size={16} /> Selected perspective
        </p>
        <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{persona.label}</h2>
        <p className="mt-3 font-display text-xl leading-snug text-accent">{persona.headline}</p>
        <p className="mt-4 leading-relaxed text-muted">{persona.summary}</p>

        <p className="label mt-6">Target roles</p>
        <ul className="flex flex-wrap gap-2">
          {persona.targetRoles.map((role) => (
            <li key={role} className="chip">{role}</li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <ResumeButton resume={resumeForPersona(persona)} variant="solid" label="Download recommended resume" />
          {showPageLink && (
            <Link to={`/${persona.slug}`} className="btn btn-outline">
              Full perspective page <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="card p-5 sm:col-span-2" aria-labelledby={`${persona.id}-skills`}>
          <h3 id={`${persona.id}-skills`} className="label">Core competencies (prioritised)</h3>
          <ul className="flex flex-wrap gap-2">
            {highlighted.map((skill) => (
              <li key={skill.id} className="chip chip-accent">{skill.name}</li>
            ))}
          </ul>
          <details className="mt-4 text-sm">
            <summary className="cursor-pointer text-muted hover:text-ink">Other verified skills ({others.length})</summary>
            <ul className="mt-3 flex flex-wrap gap-2">
              {others.map((skill) => (
                <li key={skill.id} className="chip">{skill.name}</li>
              ))}
            </ul>
          </details>
        </section>

        <section className="card p-5" aria-labelledby={`${persona.id}-projects`}>
          <h3 id={`${persona.id}-projects`} className="label">Featured projects</h3>
          <ul className="grid gap-2.5 text-sm">
            {featured.map((project) => (
              <li key={project.id}>
                <Link to={`/projects#project-${project.id}`} className="font-medium hover:text-accent hover:underline">{project.title}</Link>
                <span className="block text-xs text-muted">{project.organization}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-5" aria-labelledby={`${persona.id}-achievements`}>
          <h3 id={`${persona.id}-achievements`} className="label">Highlighted achievements</h3>
          <ul className="grid gap-2.5 text-sm">
            {achievements.map((achievement) => (
              <li key={achievement.id}>{achievement.title}</li>
            ))}
          </ul>
        </section>

        <section className="card p-5 sm:col-span-2" aria-labelledby={`${persona.id}-experience`}>
          <h3 id={`${persona.id}-experience`} className="label">Relevant experience</h3>
          <ul className="grid gap-3 text-sm">
            {experience.map((job) => (
              <li key={job.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line/10 pb-3 last:border-0 last:pb-0">
                <span>
                  <span className="font-semibold">{companyName(job)}</span>
                  <span className="text-muted"> — {primaryRole(job).title}</span>
                </span>
                <span className="font-mono text-xs text-muted">{formatRange(job.startDate, job.endDate)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
