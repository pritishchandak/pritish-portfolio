import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { Expertise } from "../../types/career";
import {
  achievementsForExpertise,
  companyName,
  employments,
  projectsForExpertise,
  resolveIds,
  skillById,
  technologyById,
} from "../../utils/data";
import { formatRange } from "../../utils/format";
import { Icon } from "../common/Icon";

export function ExpertiseCard({ area, defaultOpen = false }: { area: Expertise; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  const evidence = employments
    .map((employment) => ({ employment, items: employment.responsibilities.filter((item) => item.expertiseIds.includes(area.id)) }))
    .filter((entry) => entry.items.length > 0);
  const projects = projectsForExpertise(area.id);
  const achievements = achievementsForExpertise(area.id);
  const skills = resolveIds(skillById, area.skillIds);
  const technologies = resolveIds(technologyById, area.technologyIds);
  const impacts = projects.filter((project) => project.businessImpact);
  const panelId = `expertise-${area.id}`;

  return (
    <article className="card overflow-hidden">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-start gap-4 p-5 text-left hover:bg-surface2/60"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded bg-accent/15 text-accent">
            <Icon name={area.icon} size={20} />
          </span>
          <span className="flex-1">
            <span className="block font-display text-lg font-semibold">{area.name}</span>
            <span className="mt-1 block text-sm leading-relaxed text-muted">{area.description}</span>
            <span className="mt-3 flex flex-wrap gap-1.5">
              {evidence.map(({ employment }) => (
                <span key={employment.id} className="chip">{companyName(employment)}</span>
              ))}
            </span>
          </span>
          <ChevronDown size={20} aria-hidden="true" className={`mt-1 shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      </h3>

      {open && (
        <div id={panelId} className="grid gap-6 border-t border-line/10 p-5 text-sm">
          <div>
            <h4 className="label">Verified professional experience</h4>
            {evidence.length > 0 ? (
              <ul className="grid gap-3">
                {evidence.map(({ employment, items }) => (
                  <li key={employment.id}>
                    <p className="font-semibold">
                      {companyName(employment)}
                      <span className="ml-2 font-mono text-xs font-normal text-muted">{formatRange(employment.startDate, employment.endDate)}</span>
                    </p>
                    <ul className="mt-1 grid gap-1.5 text-muted">
                      {items.map((item) => <li key={item.text} className="leading-relaxed">{item.text}</li>)}
                    </ul>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted">No tagged experience yet.</p>
            )}
          </div>

          <div>
            <h4 className="label">Skills</h4>
            <ul className="flex flex-wrap gap-2">{skills.map((skill) => <li key={skill.id} className="chip chip-accent">{skill.name}</li>)}</ul>
          </div>

          {technologies.length > 0 && (
            <div>
              <h4 className="label">Technologies used</h4>
              <ul className="flex flex-wrap gap-2">{technologies.map((technology) => <li key={technology.id} className="chip">{technology.name}</li>)}</ul>
            </div>
          )}

          <div>
            <h4 className="label">Related projects</h4>
            <ul className="grid gap-1.5">
              {projects.map((project) => (
                <li key={project.id}>
                  <Link to={`/projects#project-${project.id}`} className="text-accent hover:underline">{project.title}</Link>
                  <span className="text-muted"> — {project.organization}</span>
                </li>
              ))}
            </ul>
          </div>

          {achievements.length > 0 && (
            <div>
              <h4 className="label">Achievements</h4>
              <ul className="grid gap-1.5">{achievements.map((achievement) => <li key={achievement.id}>{achievement.title}</li>)}</ul>
            </div>
          )}

          {impacts.length > 0 && (
            <div>
              <h4 className="label">Business outcomes (as documented)</h4>
              <ul className="grid gap-1.5 text-muted">
                {impacts.slice(0, 3).map((project) => <li key={project.id}><span className="font-medium text-ink">{project.title}:</span> {project.businessImpact}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
