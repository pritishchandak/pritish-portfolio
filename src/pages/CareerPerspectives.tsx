import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PersonaPanel } from "../components/hero/PersonaPanel";
import { PersonaSelector } from "../components/hero/PersonaSelector";
import { PageHeader, Section } from "../components/layout/Section";
import { RecruiterExplorer } from "../components/recruiter/RecruiterExplorer";
import { usePersona } from "../hooks/usePersona";
import { personaById, personaBySlug } from "../utils/data";

/** Serves both /perspectives and the persona routes (e.g. /product-leadership). */
export default function CareerPerspectives({ personaSlug }: { personaSlug?: string }) {
  const navigate = useNavigate();
  const { persona: selected, setPersonaId } = usePersona();
  const routePersona = personaBySlug(personaSlug);
  const persona = routePersona ?? selected;

  useEffect(() => {
    if (routePersona) setPersonaId(routePersona.id);
  }, [routePersona, setPersonaId]);

  const select = (id: string) => {
    setPersonaId(id);
    const next = personaById.get(id);
    if (next) navigate(`/${next.slug}`);
  };

  return (
    <>
      <PageHeader
        eyebrow={routePersona ? "Career perspective" : "Career perspectives"}
        title={routePersona ? routePersona.label : "One master profile. Business-and-technology leadership perspectives."}
        lead={
          routePersona
            ? routePersona.headline
            : "Choose a perspective to see the same verified career history through a different lens: customer-and-product outcomes in AI Product leadership, and deep technical architecture in Solution Architecture."
        }
      />

      <section className="on-navy bg-navy2 py-8 text-white">
        <div className="container-page">
          <PersonaSelector layout="grid" value={persona.id} onSelect={select} />
        </div>
      </section>

      <Section>
        <PersonaPanel persona={persona} showPageLink={!routePersona} />
      </Section>

      <Section
        id="find-experience"
        eyebrow="Recruiter experience explorer"
        title="Find my relevant experience."
        lead="Select a role, industry, expertise or technology. Results are deterministic matches against the career data, with the reasons shown. There are no suitability scores."
        alt
      >
        <RecruiterExplorer />
      </Section>
    </>
  );
}
