import { ArrowRight, Boxes, Briefcase, FileText, FolderKanban } from "lucide-react";
import { Link } from "react-router-dom";
import { Hero } from "../components/hero/Hero";
import { PersonaPanel } from "../components/hero/PersonaPanel";
import { Section } from "../components/layout/Section";
import { usePersona } from "../hooks/usePersona";

const explore = [
  { to: "/career", title: "Career journey", text: "An interactive timeline from software engineer to AI technology product, strategy and architecture leadership.", icon: Briefcase },
  { to: "/expertise", title: "Expertise explorer", text: "Ten expertise areas linked to verified roles, projects and technologies.", icon: Boxes },
  { to: "/projects", title: "Projects & achievements", text: "Case studies with challenge, role, solution approach and documented impact.", icon: FolderKanban },
  { to: "/resumes", title: "Resume center", text: "Role-specific resumes, all generated from one master career profile.", icon: FileText },
];

export default function Home() {
  const { persona } = usePersona();
  return (
    <>
      <Hero />
      <Section id="perspective" alt>
        <PersonaPanel persona={persona} />
      </Section>
      <Section eyebrow="Explore" title="Everything derives from one master profile.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {explore.map(({ to, title, text, icon: ExploreIcon }) => (
            <li key={to}>
              <Link to={to} className="card group flex h-full flex-col p-5 transition hover:-translate-y-1 hover:border-accent/60">
                <ExploreIcon size={22} aria-hidden="true" className="text-accent" />
                <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                  Open <ArrowRight size={14} aria-hidden="true" className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
