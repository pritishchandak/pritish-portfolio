import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { expertiseById, projects } from "../../utils/data";
import { ProjectCard } from "./ProjectCard";

const filters = [
  { id: "product-management", label: "Product Management" },
  { id: "enterprise-architecture", label: "Enterprise Architecture" },
  { id: "artificial-intelligence", label: "AI" },
  { id: "cloud-architecture", label: "Cloud" },
  { id: "platform-engineering", label: "Platform Engineering" },
  { id: "digital-transformation", label: "Digital Transformation" },
];

export function ProjectList() {
  const [filter, setFilter] = useState("");
  const { hash } = useLocation();
  const linkedId = hash.startsWith("#project-") ? hash.slice("#project-".length) : "";

  // A deep link such as /projects#project-aquaeasy must never be hidden by a filter.
  useEffect(() => {
    if (linkedId) setFilter("");
  }, [linkedId]);

  const visible = useMemo(() => (filter ? projects.filter((project) => project.expertiseIds.includes(filter)) : projects), [filter]);

  return (
    <div>
      <div role="group" aria-label="Filter projects by expertise" className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={filter === ""} onClick={() => setFilter("")} className={`chip min-h-[36px] ${filter === "" ? "chip-accent" : "hover:border-accent"}`}>
          All projects
        </button>
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(filter === item.id ? "" : item.id)}
            className={`chip min-h-[36px] ${filter === item.id ? "chip-accent" : "hover:border-accent"}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p className="mt-5 text-sm text-muted" role="status">
        {visible.length} of {projects.length} projects{filter ? ` · ${expertiseById.get(filter)?.name}` : ""}
      </p>

      <div className="mt-4 grid gap-4 lg:grid-cols-2 lg:items-start">
        {visible.map((project) => <ProjectCard key={project.id} project={project} defaultOpen={project.id === linkedId} />)}
      </div>
    </div>
  );
}
