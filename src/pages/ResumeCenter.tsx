import { PageHeader, Section } from "../components/layout/Section";
import { ResumeCard } from "../components/resumes/ResumeCard";
import { resumes } from "../utils/data";

export default function ResumeCenter() {
  return (
    <>
      <PageHeader
        eyebrow="Resume center"
        title="One master profile. Role-ready resumes."
        lead="Every resume flavour uses the same verified employment history, titles and dates. Download an approved PDF when available, or generate a clean, ATS-friendly print version from the master profile."
      />
      <Section>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {resumes.map((resume) => (
            <li key={resume.id}>
              <ResumeCard resume={resume} />
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">
          Print-ready versions open your browser's print dialog. Choose "Save as PDF" to keep a copy. Resumes marked "Coming soon" will appear here as soon as the approved PDF is published.
        </p>
      </Section>
    </>
  );
}
