import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { expertise, resolveIds, skillById, technologyById } from "../../utils/data";
import { ExpertiseCard } from "./ExpertiseCard";

export function ExpertiseExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return expertise.filter((area) => {
      if (category && area.id !== category) return false;
      if (!needle) return true;
      const haystack = [
        area.name,
        area.description,
        ...resolveIds(skillById, area.skillIds).flatMap((skill) => [skill.name, ...skill.aliases]),
        ...resolveIds(technologyById, area.technologyIds).map((technology) => technology.name),
      ].join(" ").toLowerCase();
      return haystack.includes(needle);
    });
  }, [query, category]);

  return (
    <div>
      <div className="card p-5">
        <label htmlFor="expertise-search" className="label">Search expertise, skills or technologies</label>
        <div className="relative">
          <Search size={16} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            id="expertise-search"
            type="search"
            className="field pl-9"
            placeholder="e.g. Kafka, RAG, LangChain, agentic AI, roadmap"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div role="group" aria-label="Filter by expertise area" className="mt-4 flex flex-wrap gap-2">
          <button type="button" aria-pressed={category === ""} onClick={() => setCategory("")} className={`chip min-h-[36px] ${category === "" ? "chip-accent" : "hover:border-accent"}`}>
            All
          </button>
          {expertise.map((area) => (
            <button
              key={area.id}
              type="button"
              aria-pressed={category === area.id}
              onClick={() => setCategory(category === area.id ? "" : area.id)}
              className={`chip min-h-[36px] ${category === area.id ? "chip-accent" : "hover:border-accent"}`}
            >
              {area.name}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted" role="status">
        {results.length} of {expertise.length} expertise areas
      </p>

      {results.length > 0 ? (
        <div className="mt-4 grid gap-4 lg:grid-cols-2 lg:items-start">
          {results.map((area) => <ExpertiseCard key={`${area.id}-${results.length === 1}`} area={area} defaultOpen={results.length === 1} />)}
        </div>
      ) : (
        <div className="card mt-4 p-8 text-center">
          <p className="font-semibold">No expertise matches “{query}”.</p>
          <p className="mt-1 text-sm text-muted">Try a broader term or clear the filters.</p>
          <button type="button" className="btn btn-outline mt-4" onClick={() => { setQuery(""); setCategory(""); }}>Reset search</button>
        </div>
      )}
    </div>
  );
}
