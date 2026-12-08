import { ArrowDown, Mail, Sparkle } from "lucide-react";
import { Link } from "react-router-dom";
import { usePersona } from "../../hooks/usePersona";
import { asset } from "../../utils/assets";
import { countries, person, personas, resumeForPersona } from "../../utils/data";
import { ResumeButton } from "../resumes/ResumeButton";
import { Flag } from "../common/Flag";
import { ProfileLinks } from "../common/ProfileLinks";
import { DomainExperience } from "./DomainExperience";
import { GlobalReach } from "./GlobalReach";
import { HeroCertifications } from "./HeroCertifications";
import { PersonaSelector } from "./PersonaSelector";

export function Hero() {
  const { persona, setPersonaId } = usePersona();

  return (
    <section className="on-navy relative overflow-hidden bg-navy text-white" aria-labelledby="hero-title">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-48 h-[640px] w-[640px] rounded-full border border-sky/15" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-2 -top-24 h-[380px] w-[380px] rounded-full border border-sky/10" />
      <div className="container-page relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
        <div>
          <img
            src={asset(person.photo)}
            alt={`Portrait of ${person.displayName}`}
            width={176}
            height={176}
            className="h-36 w-36 rounded-full border-[3px] border-sky object-cover object-[50%_22%] shadow-[0_0_0_8px_rgba(169,216,250,0.12)] sm:h-44 sm:w-44"
          />

          <h1 id="hero-title" className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            {person.displayName}
            <span className="mt-2 block text-3xl text-sky sm:text-4xl">{person.headline}</span>
          </h1>
          <p className="mt-4 font-mono text-xs uppercase leading-relaxed tracking-wider text-mist">{person.tagline}</p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-mist">{person.valueProposition}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/career" className="btn btn-primary">
              <ArrowDown size={16} aria-hidden="true" /> Explore my career
            </Link>
            <Link to="/expertise" className="btn btn-outline-navy">
              <Sparkle size={16} aria-hidden="true" /> Explore expertise
            </Link>
            <ResumeButton resume={resumeForPersona(persona)} variant="outline-navy" />
            <Link to="/contact" className="btn btn-outline-navy">
              <Mail size={16} aria-hidden="true" /> Contact me
            </Link>
            <ProfileLinks />
          </div>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Countries worked in">
            {countries.map((country) => (
              <li key={country.id} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-sm">
                <Flag code={country.id} className="h-4 w-6" />
                {country.name}
              </li>
            ))}
          </ul>

          <dl className="mt-8 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-6">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-mist">Experience</dt>
              <dd className="mt-1 font-display text-2xl">{person.yearsOfExperience}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-mist">Perspectives</dt>
              <dd className="mt-1 font-display text-2xl">{personas.length}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-mist">Countries</dt>
              <dd className="mt-1 font-display text-2xl">{countries.length}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-lg border border-sky/25 bg-gradient-to-br from-navy3/80 to-navy2/80 p-6 sm:p-8">
          <PersonaSelector value={persona.id} onSelect={setPersonaId} />
          <div className="mt-6 border-t border-white/10 pt-5" aria-live="polite">
            <p className="font-display text-xl leading-snug">{persona.headline}</p>
            <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-mist">{persona.summary}</p>
            <Link to={`/${persona.slug}`} className="mt-4 inline-block text-sm font-semibold text-sky hover:underline">
              Open the {persona.label} perspective →
            </Link>
          </div>
        </div>
      </div>
      <HeroCertifications />
      <GlobalReach />
      <DomainExperience />
    </section>
  );
}
