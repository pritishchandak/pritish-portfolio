import { Factory, Landmark, Layers3, Plane, type LucideIcon } from "lucide-react";
import { asset } from "../../utils/assets";
import { domains, organizationById, resolveIds } from "../../utils/data";

const domainIcons: Record<string, LucideIcon> = { bfs: Landmark, manufacturing: Factory, airline: Plane };

/** Hero highlight: industry domains worked in and the organizations (employers and clients) in each. */
export function DomainExperience() {
  const total = new Set(domains.flatMap((domain) => domain.organizationIds)).size;

  return (
    <div className="relative border-t border-white/10 bg-white/[0.03]">
      <div className="container-page py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-sky">
              <Layers3 size={14} aria-hidden="true" /> Domain experience
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-snug sm:text-3xl">
              {domains.length} domains · {total} organizations
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-mist">
            Delivering for employers and clients across {domains.map((domain) => domain.shortName).join(", ")}.
          </p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.4fr_1.2fr_0.8fr]">
          {domains.map((domain) => {
            const DomainIcon = domainIcons[domain.id] ?? Layers3;
            const organizations = resolveIds(organizationById, domain.organizationIds);
            return (
              <section key={domain.id} aria-labelledby={`domain-${domain.id}`} className="rounded-lg border border-white/15 bg-white/[0.05] p-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded bg-sky/15 text-sky">
                    <DomainIcon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 id={`domain-${domain.id}`} className="font-display text-lg font-semibold leading-tight">{domain.shortName}</h3>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-mist">{domain.name}</p>
                  </div>
                </div>

                <ul className="mt-5 grid grid-cols-2 gap-2.5">
                  {organizations.map((organization) => (
                    <li
                      key={organization.id}
                      title={organization.via ? `${organization.name} (via ${organization.via})` : organization.name}
                      className="flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-md bg-white px-2.5 py-1.5 text-center ring-1 ring-black/10"
                    >
                      {organization.logo && (
                        <img
                          src={asset(organization.logo)}
                          alt={organization.wordmark ? organization.name : ""}
                          loading="lazy"
                          className={organization.wordmark ? "h-6 w-auto max-w-[88%] object-contain" : "h-5 w-auto max-w-[56px] object-contain"}
                        />
                      )}
                      {!(organization.logo && organization.wordmark) && (
                        <span className={organization.logo ? "text-[10px] font-semibold leading-tight text-navy" : "text-xs font-bold leading-tight text-navy"}>
                          {organization.name}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
