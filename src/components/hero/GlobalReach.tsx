import { Cloud, Globe2, MapPinned } from "lucide-react";
import { asset } from "../../utils/assets";
import { globalReach } from "../../utils/data";
import { Flag } from "../common/Flag";

/** Hero highlight: countries, regions and cloud platforms worked across. Derived from the career data. */
export function GlobalReach() {
  const { countries, regions, cloud } = globalReach();

  return (
    <div className="relative border-t border-white/10 bg-white/[0.03]">
      <div className="container-page py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-sky">
              <Globe2 size={14} aria-hidden="true" /> Global footprint
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-snug sm:text-3xl">
              {countries.length} countries · {regions.length} regions · {cloud.length} cloud platforms
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-mist">
            Hands-on delivery and onsite leadership with multicultural teams across {regions.join(" and ")}.
          </p>
        </div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {countries.map((country) => (
            <li key={country.id} className="rounded-lg border border-white/15 bg-white/[0.05] p-4">
              <div className="flex items-center gap-3">
                <Flag code={country.id} className="h-7 w-10" />
                <div>
                  <p className="font-display text-lg font-semibold leading-tight">{country.name}</p>
                  <p className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-mist">
                    <MapPinned size={11} aria-hidden="true" /> {country.region}
                  </p>
                </div>
              </div>
              <ul className="mt-3 grid gap-1.5 text-xs leading-relaxed text-mist">
                {country.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
            <Cloud size={14} aria-hidden="true" /> Cloud platforms
          </span>
          {cloud.map((platform) => (
            <span key={platform.id} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-navy">
              {platform.logo && <img src={asset(platform.logo)} alt="" className="h-4 w-auto max-w-[28px] object-contain" />}
              {platform.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
