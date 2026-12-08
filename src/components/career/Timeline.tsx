import { useMemo, useState } from "react";
import { employmentRelevance, employments, industries, personaById, personas, technologiesInUse } from "../../utils/data";
import { ExperienceCard } from "./ExperienceCard";

export function Timeline() {
  const [industryId, setIndustryId] = useState("");
  const [technologyId, setTechnologyId] = useState("");
  const [personaId, setPersonaId] = useState("");
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set([employments[0].id]));

  const technologyOptions = useMemo(() => technologiesInUse(), []);

  const filtered = useMemo(() => {
    const persona = personaId ? personaById.get(personaId) : undefined;
    return employments.filter(
      (employment) =>
        (!industryId || employment.industryIds.includes(industryId)) &&
        (!technologyId || employment.technologyIds.includes(technologyId)) &&
        (!persona || employmentRelevance(employment, persona.expertiseIds) > 0),
    );
  }, [industryId, technologyId, personaId]);

  const hasFilters = Boolean(industryId || technologyId || personaId);
  const allExpanded = filtered.length > 0 && filtered.every((employment) => expanded.has(employment.id));

  const toggle = (id: string) =>
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div>
      <form className="card grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4" aria-label="Filter career journey" onSubmit={(event) => event.preventDefault()}>
        <div>
          <label htmlFor="filter-industry" className="label">Industry</label>
          <select id="filter-industry" className="field" value={industryId} onChange={(event) => setIndustryId(event.target.value)}>
            <option value="">All industries</option>
            {industries.map((industry) => <option key={industry.id} value={industry.id}>{industry.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="filter-technology" className="label">Technology</label>
          <select id="filter-technology" className="field" value={technologyId} onChange={(event) => setTechnologyId(event.target.value)}>
            <option value="">All technologies</option>
            {technologyOptions.map((technology) => <option key={technology.id} value={technology.id}>{technology.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="filter-persona" className="label">Career perspective</label>
          <select id="filter-persona" className="field" value={personaId} onChange={(event) => setPersonaId(event.target.value)}>
            <option value="">All perspectives</option>
            {personas.map((persona) => <option key={persona.id} value={persona.id}>{persona.label}</option>)}
          </select>
        </div>
        <div className="flex items-end gap-2">
          <button
            type="button"
            className="btn btn-outline flex-1"
            disabled={!hasFilters}
            onClick={() => { setIndustryId(""); setTechnologyId(""); setPersonaId(""); }}
          >
            Clear filters
          </button>
        </div>
      </form>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted" role="status">
          Showing {filtered.length} of {employments.length} roles, newest first.
        </p>
        <button
          type="button"
          className="text-sm font-semibold text-accent hover:underline"
          onClick={() => setExpanded(allExpanded ? new Set() : new Set(filtered.map((employment) => employment.id)))}
        >
          {allExpanded ? "Collapse all" : "Expand all"}
        </button>
      </div>

      {filtered.length > 0 ? (
        <ol className="relative mt-6 grid gap-4 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:hidden before:w-px before:bg-line/20 sm:before:block">
          {filtered.map((employment) => (
            <li key={employment.id} className="sm:grid sm:grid-cols-[32px_1fr] sm:gap-5">
              <span aria-hidden="true" className="relative z-10 mt-6 hidden h-8 w-8 place-items-center rounded-full border border-accent/50 bg-bg sm:grid">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
              <ExperienceCard employment={employment} expanded={expanded.has(employment.id)} onToggle={() => toggle(employment.id)} />
            </li>
          ))}
        </ol>
      ) : (
        <div className="card mt-6 p-8 text-center">
          <p className="font-semibold">No roles match every selected filter.</p>
          <p className="mt-1 text-sm text-muted">Clear one or more filters to broaden the results.</p>
        </div>
      )}
    </div>
  );
}
