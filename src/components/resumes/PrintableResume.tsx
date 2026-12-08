import {
  achievementById,
  certifications,
  companyById,
  education,
  employments,
  employmentsForPersona,
  industriesOf,
  orderedSkills,
  person,
  personaById,
  projectById,
  relevantResponsibilities,
  resolveIds,
} from "../../utils/data";
import { formatRange } from "../../utils/format";
import type { Resume } from "../../types/career";

/** Plain, single-column, ATS-friendly resume generated from the master profile. Visible only when printing. */
export function PrintableResume({ resume }: { resume: Resume }) {
  const persona = resume.personaId ? personaById.get(resume.personaId) : undefined;
  const jobs = persona ? employmentsForPersona(persona) : employments;
  const skills = persona ? orderedSkills(persona).highlighted : [];
  const projects = persona ? resolveIds(projectById, persona.featuredProjectIds) : [];
  const achievements = persona ? resolveIds(achievementById, persona.achievementIds) : [];

  return (
    <div className="hidden bg-white p-8 text-[11pt] leading-snug text-black print:block" aria-hidden="true">
      <h1 className="font-sans text-2xl font-bold">{person.name}</h1>
      <p className="font-sans text-base">{persona ? persona.headline : person.headline}</p>
      <p className="font-sans text-sm">{person.email} · {person.location}</p>

      <h2 className="mt-4 border-b border-black font-sans text-sm font-bold uppercase">Professional summary</h2>
      <p className="mt-1 font-sans">{persona ? persona.summary : person.summary}</p>

      {skills.length > 0 && (
        <>
          <h2 className="mt-4 border-b border-black font-sans text-sm font-bold uppercase">Core competencies</h2>
          <p className="mt-1 font-sans">{skills.map((skill) => skill.name).join(" · ")}</p>
        </>
      )}

      <h2 className="mt-4 border-b border-black font-sans text-sm font-bold uppercase">Professional experience</h2>
      {jobs.map((job) => {
        const items = persona ? relevantResponsibilities(job, persona.expertiseIds) : job.responsibilities;
        const role = job.roles[0];
        return (
          <div key={job.id} className="mt-2 font-sans" style={{ breakInside: "avoid" }}>
            <p className="font-bold">{role.title}{role.focus ? ` — ${role.focus}` : ""}</p>
            <p>{companyById.get(job.companyId)?.name} · {job.location} · {formatRange(job.startDate, job.endDate)} · {industriesOf(job).join(", ")}</p>
            <ul className="ml-5 list-disc">
              {items.map((item) => <li key={item.text}>{item.text}</li>)}
            </ul>
          </div>
        );
      })}

      {projects.length > 0 && (
        <>
          <h2 className="mt-4 border-b border-black font-sans text-sm font-bold uppercase">Selected projects</h2>
          <ul className="ml-5 mt-1 list-disc font-sans">
            {projects.map((project) => <li key={project.id}><strong>{project.title}</strong> ({project.organization}): {project.myRole}</li>)}
          </ul>
        </>
      )}

      {achievements.length > 0 && (
        <>
          <h2 className="mt-4 border-b border-black font-sans text-sm font-bold uppercase">Highlighted achievements</h2>
          <ul className="ml-5 mt-1 list-disc font-sans">
            {achievements.map((achievement) => <li key={achievement.id}>{achievement.title}</li>)}
          </ul>
        </>
      )}

      <h2 className="mt-4 border-b border-black font-sans text-sm font-bold uppercase">Education</h2>
      <ul className="ml-5 mt-1 list-disc font-sans">
        {education.map((item) => <li key={item.id}>{item.credential}, {item.institution} ({item.year}, {item.grade})</li>)}
      </ul>

      <h2 className="mt-4 border-b border-black font-sans text-sm font-bold uppercase">Certifications &amp; training</h2>
      <p className="mt-1 font-sans">{certifications.map((item) => item.name).join(" · ")}</p>
    </div>
  );
}
