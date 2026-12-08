import { useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { findRelevantExperience, personaForRole } from "../../utils/recruiter";
import { companyName, expertise, industries, personas, primaryRole, technologiesInUse } from "../../utils/data";
import { formatRange } from "../../utils/format";
import { ResumeButton } from "../resumes/ResumeButton";

export function RecruiterExplorer() {
  const uid = useId();
  const [role, setRole] = useState("");
  const [industryId, setIndustryId] = useState("");
  const [expertiseId, setExpertiseId] = useState("");
  const [technologyId, setTechnologyId] = useState("");

  const technologyOptions = useMemo(() => technologiesInUse(), []);
  const result = useMemo(
    () => findRelevantExperience({ role: role || undefined, industryId: industryId || undefined, expertiseId: expertiseId || undefined, technologyId: technologyId || undefined }),
    [role, industryId, expertiseId, technologyId],
  );
  const hasFilters = Boolean(role || industryId || expertiseId || technologyId);
  const rolePersona = personaForRole(role || undefined);

  return (
    <div>
      <form className="card grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-5" aria-label="Find relevant experience" onSubmit={(event) => event.preventDefault()}>
        <div>
          <label htmlFor={`${uid}-role`} className="label">Job role</label>
          <select id={`${uid}-role`} className="field" value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="">Any role</option>
            {personas.map((persona) => (
              <optgroup key={persona.id} label={persona.label}>
                {persona.targetRoles.map((item) => <option key={item} value={item}>{item}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${uid}-industry`} className="label">Industry</label>
          <select id={`${uid}-industry`} className="field" value={industryId} onChange={(event) => setIndustryId(event.target.value)}>
            <option value="">Any industry</option>
            {industries.map((industry) => <option key={industry.id} value={industry.id}>{industry.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`${uid}-expertise`} className="label">Required expertise</label>
          <select id={`${uid}-expertise`} className="field" value={expertiseId} onChange={(event) => setExpertiseId(event.target.value)}>
            <option value="">Any expertise</option>
            {expertise.map((area) => <option key={area.id} value={area.id}>{area.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`${uid}-technology`} className="label">Technology</label>
          <select id={`${uid}-technology`} className="field" value={technologyId} onChange={(event) => setTechnologyId(event.target.value)}>
            <option value="">Any technology</option>
            {technologyOptions.map((technology) => <option key={technology.id} value={technology.id}>{technology.name}</option>)}
          </select>
        </div>
        <div className="flex items-end">
          <button type="button" className="btn btn-outline w-full" disabled={!hasFilters} onClick={() => { setRole(""); setIndustryId(""); setExpertiseId(""); setTechnologyId(""); }}>
            Reset
          </button>
        </div>
      </form>

      <div aria-live="polite" className="mt-6">
        <p className="text-sm text-muted" role="status">
          {hasFilters ? `${result.matches.length} relevant role${result.matches.length === 1 ? "" : "s"} found` : "Showing the complete career history. Choose filters to narrow it down."}
          {rolePersona && ` · ${rolePersona.label} perspective`}
        </p>

        {result.matches.length === 0 ? (
          <div className="card mt-4 p-8 text-center">
            <p className="font-semibold">No documented experience matches every selected filter.</p>
            <p className="mt-1 text-sm text-muted">Only explicit evidence from the verified career profile is matched. Try removing one filter.</p>
          </div>
        ) : (
          <ol className="mt-4 grid gap-4">
            {result.matches.map(({ employment, reasons, competencies, projects, achievements }) => (
              <li key={employment.id} className="card p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold">{companyName(employment)}</h3>
                  <span className="font-mono text-xs text-muted">{formatRange(employment.startDate, employment.endDate)}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-accent">{primaryRole(employment).title}</p>

                <p className="label mt-5">Why this is relevant</p>
                <ul className="grid gap-1.5 text-sm leading-relaxed">
                  {reasons.map((reason) => <li key={reason} className="relative pl-4 before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent">{reason}</li>)}
                </ul>

                {competencies.length > 0 && (
                  <>
                    <p className="label mt-5">Matching competencies</p>
                    <ul className="flex flex-wrap gap-1.5">{competencies.map((skill) => <li key={skill.id} className="chip chip-accent">{skill.name}</li>)}</ul>
                  </>
                )}

                {projects.length > 0 && (
                  <>
                    <p className="label mt-5">Related projects</p>
                    <ul className="grid gap-1 text-sm">
                      {projects.map((project) => (
                        <li key={project.id}><Link to={`/projects#project-${project.id}`} className="text-accent hover:underline">{project.title}</Link></li>
                      ))}
                    </ul>
                  </>
                )}

                {achievements.length > 0 && (
                  <>
                    <p className="label mt-5">Achievements</p>
                    <ul className="grid gap-1 text-sm">{achievements.map((achievement) => <li key={achievement.id}>{achievement.title}</li>)}</ul>
                  </>
                )}
              </li>
            ))}
          </ol>
        )}

        <div className="card mt-6 flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <p className="label !mb-1">Recommended resume</p>
            <p className="font-semibold">{result.recommendedResume?.title ?? "Complete Professional Profile"}</p>
          </div>
          <ResumeButton resume={result.recommendedResume} variant="solid" label="Download this resume" />
        </div>
      </div>
    </div>
  );
}
