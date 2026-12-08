import { Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { person, personas } from "../../utils/data";
import { ProfileLinks } from "../common/ProfileLinks";

export function Footer() {
  return (
    <footer className="on-navy bg-[#061521] text-mist">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl text-white">{person.displayName}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed">Built from a single verified career profile.</p>
          <a href={`mailto:${person.email}`} className="mt-4 inline-flex items-center gap-2 text-sm text-sky hover:underline">
            <Mail size={16} aria-hidden="true" /> {person.email}
          </a>
          <ProfileLinks variant="labelled" className="mt-3 !gap-5 text-sky" />
        </div>
        <nav aria-label="Career perspectives">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">Perspectives</p>
          <ul className="mt-3 grid gap-2 text-sm">
            {personas.map((persona) => (
              <li key={persona.id}>
                <Link to={`/${persona.slug}`} className="hover:text-sky">{persona.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">Explore</p>
          <ul className="mt-3 grid gap-2 text-sm">
            <li><Link to="/career" className="hover:text-sky">Career journey</Link></li>
            <li><Link to="/expertise" className="hover:text-sky">Expertise</Link></li>
            <li><Link to="/projects" className="hover:text-sky">Projects &amp; achievements</Link></li>
            <li><Link to="/resumes" className="hover:text-sky">Resume center</Link></li>
            <li><Link to="/contact" className="hover:text-sky">Contact</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-5 text-xs text-white/60">© {new Date().getFullYear()} {person.displayName}. All career information is sourced from verified resumes.</p>
      </div>
    </footer>
  );
}
