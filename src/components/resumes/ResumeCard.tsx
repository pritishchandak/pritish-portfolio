import { Download, FileText, Hourglass, Printer } from "lucide-react";
import { usePrint } from "../../hooks/usePrint";
import type { Resume } from "../../types/career";
import { isResumeAvailable, resumeUrl } from "../../utils/assets";
import { personaForResume, resolveIds, skillById } from "../../utils/data";

export function ResumeCard({ resume }: { resume: Resume }) {
  const { printResume } = usePrint();
  const persona = personaForResume(resume);
  const available = isResumeAvailable(resume.file);
  const competencies = persona ? resolveIds(skillById, persona.highlightSkillIds).slice(0, 5) : [];

  return (
    <article className="card flex flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-10 w-10 place-items-center rounded bg-accent/15 text-accent">
          <FileText size={20} aria-hidden="true" />
        </span>
        <span className={`chip ${available ? "chip-accent" : ""}`}>{available ? "PDF available" : "Coming soon"}</span>
      </div>

      <h3 className="mt-4 font-display text-xl font-semibold">{resume.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{resume.description}</p>

      <p className="label mt-5">Target roles</p>
      <p className="text-sm">{persona ? persona.targetRoles.join(" · ") : "All career perspectives"}</p>

      {competencies.length > 0 && (
        <>
          <p className="label mt-4">Highlighted competencies</p>
          <ul className="flex flex-wrap gap-1.5">
            {competencies.map((skill) => <li key={skill.id} className="chip">{skill.name}</li>)}
          </ul>
        </>
      )}

      <div className="mt-6 flex flex-wrap gap-3 pt-1">
        {available ? (
          <a className="btn btn-solid" href={resumeUrl(resume.file)} download>
            <Download size={16} aria-hidden="true" /> Download PDF
          </a>
        ) : (
          <span className="btn cursor-not-allowed border border-dashed border-line/30 text-muted hover:translate-y-0" role="status">
            <Hourglass size={16} aria-hidden="true" /> PDF coming soon
          </span>
        )}
        <button type="button" className="btn btn-outline" onClick={() => printResume(resume)}>
          <Printer size={16} aria-hidden="true" /> Print-ready version
        </button>
      </div>
    </article>
  );
}
