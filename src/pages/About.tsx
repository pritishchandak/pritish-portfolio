import { Assistant } from "../components/assistant/Assistant";
import { PageHeader, Section } from "../components/layout/Section";
import { CertificationBadges } from "../components/resumes/CertificationBadges";
import { asset } from "../utils/assets";
import {
  achievements,
  allIndustriesWorked,
  education,
  employments,
  globalReach,
  person,
} from "../utils/data";

const recognition = achievements.filter((achievement) => achievement.type === "recognition" || achievement.type === "community");

export default function About() {
  const { countries } = globalReach();
  return (
    <>
      <PageHeader eyebrow="About" title="Bridging ambition and architecture." lead={person.valueProposition} />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-14">
          <figure>
            <img
              src={asset(person.photo)}
              alt={`${person.displayName} smiling in a blue shirt`}
              width={768}
              height={840}
              loading="lazy"
              className="aspect-[4/5] w-full max-w-xs rounded-lg object-cover object-[50%_20%] shadow-xl"
            />
          </figure>
          <div>
            <p className="font-display text-2xl leading-relaxed">{person.summary}</p>
            <dl className="mt-8 grid gap-6 sm:grid-cols-3">
              <div className="card p-4">
                <dt className="label">Experience</dt>
                <dd className="font-display text-2xl">{person.yearsOfExperience}</dd>
              </div>
              <div className="card p-4">
                <dt className="label">Employers</dt>
                <dd className="font-display text-2xl">{new Set(employments.map((employment) => employment.companyId)).size}</dd>
              </div>
              <div className="card p-4">
                <dt className="label">Countries worked in</dt>
                <dd className="text-sm font-medium leading-relaxed">{countries.map((country) => country.name).join(", ")}</dd>
              </div>
            </dl>
            <p className="label mt-8">Industries</p>
            <ul className="flex flex-wrap gap-2">
              {allIndustriesWorked().map((name) => <li key={name} className="chip chip-accent">{name}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      <Section eyebrow="Foundation" title="Education and recognition" alt>
        <div className="grid gap-8 lg:grid-cols-2">
          <section aria-labelledby="education-heading" className="card p-6">
            <h3 id="education-heading" className="font-display text-xl font-semibold">Education</h3>
            <ul className="mt-4 grid gap-4 text-sm">
              {education.map((item) => (
                <li key={item.id}>
                  <p className="font-semibold">{item.credential}</p>
                  <p className="text-muted">{item.institution}</p>
                  <p className="font-mono text-xs text-muted">{item.year} · {item.grade}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="recognition-heading" className="card p-6">
            <h3 id="recognition-heading" className="font-display text-xl font-semibold">Recognition &amp; community</h3>
            <ul className="mt-4 grid gap-3 text-sm">
              {recognition.map((item) => <li key={item.id}>{item.title}</li>)}
            </ul>
          </section>
        </div>
      </Section>

      <Section id="certifications" eyebrow="Certifications" title="Multi-cloud certified.">
        <CertificationBadges />
      </Section>

      <Section eyebrow="Ask about Pritish" title="A knowledge-based career assistant." lead="Ask a question and get an answer built only from the verified career profile.">
        <Assistant />
      </Section>
    </>
  );
}
