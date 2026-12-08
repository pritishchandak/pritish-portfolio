import { Copy, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { analyzeJobDescription, type TailorAnalysis } from "./analyze";

export function TailorTool() {
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState<TailorAnalysis | null>(null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!analysis) return;
    await navigator.clipboard.writeText(analysis.summaryDraft);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <main className="container-page py-10">
      <p className="eyebrow">Owner tool · local only</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Tailor my resume</h1>
      <p className="mt-3 flex max-w-3xl items-start gap-2 text-sm leading-relaxed text-muted">
        <ShieldAlert size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
        This tool runs only on your machine (<code>npm run owner</code>) and is never part of the published website. Nothing is stored or sent anywhere; closing the tab clears the job description.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <label htmlFor="jd" className="label">Paste a job description</label>
          <textarea id="jd" className="field min-h-[320px] py-3" value={jobDescription} onChange={(event) => setJobDescription(event.target.value)} placeholder="Paste the full job description here…" />
          <button type="button" className="btn btn-solid mt-4" disabled={!jobDescription.trim()} onClick={() => setAnalysis(analyzeJobDescription(jobDescription))}>
            Analyse against verified profile
          </button>
        </div>

        <div aria-live="polite">
          {!analysis ? (
            <p className="text-sm text-muted">Results appear here. Matching is keyword-based against the verified master profile; always review before using.</p>
          ) : (
            <div className="grid gap-4">
              <section className="card p-5">
                <h2 className="label">Recommended perspective &amp; resume</h2>
                <p className="font-semibold">{analysis.recommendedPersona ? `${analysis.recommendedPersona.label} → ${analysis.recommendedResume?.title}` : "No clear match: review manually or use the Complete Professional Profile."}</p>
                <ul className="mt-2 flex flex-wrap gap-1.5 text-xs">
                  {analysis.personaRanking.map(({ persona, hits }) => <li key={persona.id} className="chip">{persona.shortLabel}: {hits} matching signals</li>)}
                </ul>
              </section>

              <section className="card p-5">
                <h2 className="label">Matched verified skills &amp; technologies</h2>
                <ul className="flex flex-wrap gap-1.5">
                  {analysis.matchedSkills.map((skill) => <li key={skill.id} className="chip chip-accent">{skill.name}</li>)}
                  {analysis.matchedTechnologies.map((technology) => <li key={technology.id} className="chip">{technology.name}</li>)}
                </ul>
                {analysis.matchedSkills.length + analysis.matchedTechnologies.length === 0 && <p className="text-sm text-muted">No direct matches found.</p>}
              </section>

              <section className="card p-5">
                <h2 className="label">Relevant projects &amp; achievements</h2>
                <ul className="grid gap-1 text-sm">
                  {analysis.projects.map((project) => <li key={project.id}>{project.title} <span className="text-muted">— {project.organization}</span></li>)}
                  {analysis.achievements.map((achievement) => <li key={achievement.id} className="text-muted">★ {achievement.title}</li>)}
                </ul>
              </section>

              <section className="card border-dashed p-5">
                <h2 className="label">Possible genuine gaps (no evidence in verified profile)</h2>
                {analysis.gaps.length ? <ul className="flex flex-wrap gap-1.5">{analysis.gaps.map((gap) => <li key={gap} className="chip">{gap}</li>)}</ul> : <p className="text-sm text-muted">None found in the checked term list. This is not an exhaustive gap analysis.</p>}
              </section>

              <section className="card p-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="label !mb-0">Reviewable summary draft</h2>
                  <button type="button" className="btn btn-outline min-h-[36px]" onClick={() => void copy()}><Copy size={14} aria-hidden="true" /> {copied ? "Copied" : "Copy"}</button>
                </div>
                <p className="mt-3 text-sm leading-relaxed">{analysis.summaryDraft}</p>
                <p className="mt-3 text-xs text-muted">Built only from verified persona text and matched skills. Edit before use; never add experience you do not have.</p>
              </section>

              <section className="card p-5">
                <h2 className="label">Top job-description keywords</h2>
                <p className="text-sm text-muted">{analysis.keywords.join(", ")}</p>
              </section>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
