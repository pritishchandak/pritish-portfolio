import { Mail, MapPin, Share2 } from "lucide-react";
import { ProfileLinks } from "../components/common/ProfileLinks";
import { PageHeader, Section } from "../components/layout/Section";
import { ResumeButton } from "../components/resumes/ResumeButton";
import { completeResume, person, resumeForPersona, personas } from "../utils/data";

export default function Contact() {
  const defaultResume = resumeForPersona(personas[0]) ?? completeResume;
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s build what’s next, responsibly."
        lead="For technology leadership, product, architecture, AI or transformation opportunities."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card p-6 sm:p-8">
            <Mail size={22} aria-hidden="true" className="text-accent" />
            <h2 className="mt-4 font-display text-2xl font-semibold">Email</h2>
            <p className="mt-2 text-sm text-muted">The best way to reach Pritish about professional opportunities.</p>
            <a href={`mailto:${person.email}`} className="mt-5 inline-block break-all text-lg font-semibold text-accent hover:underline">
              {person.email}
            </a>
          </div>
          <div className="card p-6 sm:p-8">
            <Share2 size={22} aria-hidden="true" className="text-accent" />
            <h2 className="mt-4 font-display text-2xl font-semibold">Professional profiles</h2>
            <p className="mt-2 text-sm text-muted">Connect on LinkedIn or explore projects on GitHub.</p>
            <ProfileLinks variant="labelled" className="mt-5 !gap-6 text-lg font-semibold text-accent" />
          </div>
          <div className="card p-6 sm:p-8 md:col-span-2">
            <MapPin size={22} aria-hidden="true" className="text-accent" />
            <h2 className="mt-4 font-display text-2xl font-semibold">Location &amp; availability</h2>
            <p className="mt-2 text-sm text-muted">{person.location}</p>
            <div className="mt-5">
              <ResumeButton resume={defaultResume} variant="solid" />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
