import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme";
import { asset } from "../../utils/assets";
import { person, personas } from "../../utils/data";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/career", label: "Career" },
  { to: "/expertise", label: "Expertise" },
  { to: "/projects", label: "Projects" },
  { to: "/perspectives", label: "Perspectives" },
  { to: "/resumes", label: "Resumes" },
  { to: "/contact", label: "Contact" },
];

const personaPaths = personas.map((persona) => `/${persona.slug}`);

export function Navigation() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const normalized = pathname.replace(/\/+$/, "") || "/";

  const linkClass = (active: boolean) =>
    `rounded px-2.5 py-2 text-sm transition-colors ${active ? "text-sky" : "text-mist hover:text-white"}`;

  return (
    <header className="on-navy sticky top-0 z-40 border-b border-white/10 bg-navy/95 text-white backdrop-blur">
      <div className="container-page flex min-h-[72px] items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)} aria-label={`${person.displayName} — home`}>
          <img src={asset(person.photo)} alt="" width={40} height={40} className="h-10 w-10 rounded-full border border-sky/60 object-cover object-[50%_25%]" />
          <span className="leading-tight">
            <span className="block font-mono text-xs font-semibold uppercase tracking-[0.14em]">{person.displayName}</span>
            <span className="block text-[11px] text-mist">{person.headline}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => linkClass(link.to === "/perspectives" ? isActive || personaPaths.includes(normalized) : isActive)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-11 w-11 place-items-center rounded border border-white/20 text-mist transition hover:border-sky hover:text-sky"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to moon theme"}
          >
            {theme === "dark" ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded border border-white/20 text-mist transition hover:border-sky hover:text-sky xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/10 bg-navy xl:hidden">
          <ul className="container-page grid gap-1 py-3 sm:grid-cols-2">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `block ${linkClass(link.to === "/perspectives" ? isActive || personaPaths.includes(normalized) : isActive)} py-3`}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
