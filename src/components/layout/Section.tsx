import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
}

/** Navy page banner used at the top of every inner page. */
export function PageHeader({ eyebrow, title, lead }: PageHeaderProps) {
  return (
    <header className="on-navy relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-40 h-[420px] w-[420px] rounded-full border border-sky/15" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-4 -top-20 h-[240px] w-[240px] rounded-full border border-sky/10" />
      <div className="container-page relative py-14 sm:py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist">{lead}</p>}
      </div>
    </header>
  );
}

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  lead?: ReactNode;
  alt?: boolean;
  children: ReactNode;
}

export function Section({ id, eyebrow, title, lead, alt, children }: SectionProps) {
  return (
    <section id={id} className={`py-14 sm:py-20 ${alt ? "bg-alt" : ""}`}>
      <div className="container-page">
        {(eyebrow || title) && (
          <div className="mb-10 max-w-2xl">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h2 className="mt-2 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{title}</h2>}
            {lead && <p className="mt-4 leading-relaxed text-muted">{lead}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
