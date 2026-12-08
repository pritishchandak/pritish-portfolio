import { BadgeCheck } from "lucide-react";
import { certifications } from "../../utils/data";
import { CertificationBadges } from "../resumes/CertificationBadges";

/** Hero highlight: certifications with logos, given the same prominence as the global footprint. */
export function HeroCertifications() {
  const certified = certifications.filter((item) => item.type === "certification");

  return (
    <div className="relative border-t border-white/10">
      <div className="container-page py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-sky">
              <BadgeCheck size={14} aria-hidden="true" /> Certifications
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-snug sm:text-3xl">
              {certified.length} certifications · AWS · Azure · Cloud Foundry · Java
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-mist">
            Multi-cloud certified across Azure, AWS and Pivotal Cloud Foundry, with Java, Scala and German language credentials.
          </p>
        </div>
        <div className="mt-8">
          <CertificationBadges variant="navy" />
        </div>
      </div>
    </div>
  );
}
