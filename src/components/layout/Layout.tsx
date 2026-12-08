import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { usePrint } from "../../hooks/usePrint";
import { useSeo } from "../../hooks/useSeo";
import { notFoundRoute, routeMeta } from "../../utils/routes";
import { Navigation } from "../navigation/Navigation";
import { PrintableResume } from "../resumes/PrintableResume";
import { Footer } from "./Footer";

/** Scroll to top on route change, or to the element named by the URL hash (e.g. /projects#project-aquaeasy). */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export function Layout() {
  const { printing } = usePrint();
  const { pathname } = useLocation();
  useSeo(routeMeta(pathname) ?? notFoundRoute);
  return (
    <>
      <div className="print:hidden">
        <a href="#main" className="absolute left-4 top-[-60px] z-50 rounded bg-white px-4 py-2 font-semibold text-navy focus:top-3">
          Skip to content
        </a>
        <Navigation />
        <main id="main" tabIndex={-1} className="outline-none">
          <Outlet />
        </main>
        <Footer />
        <ScrollManager />
      </div>
      {printing && <PrintableResume resume={printing} />}
    </>
  );
}
