import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Resume } from "../types/career";

interface PrintContextValue {
  printing: Resume | null;
  printResume: (resume: Resume) => void;
}

const PrintContext = createContext<PrintContextValue | null>(null);

export function PrintProvider({ children }: { children: ReactNode }) {
  const [printing, setPrinting] = useState<Resume | null>(null);

  const printResume = useCallback((resume: Resume) => setPrinting(resume), []);

  // Print after the printable resume has rendered, then clear it.
  useEffect(() => {
    if (!printing) return;
    const timer = window.setTimeout(() => window.print(), 80);
    const clear = () => setPrinting(null);
    window.addEventListener("afterprint", clear);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("afterprint", clear);
    };
  }, [printing]);

  const value = useMemo(() => ({ printing, printResume }), [printing, printResume]);
  return <PrintContext.Provider value={value}>{children}</PrintContext.Provider>;
}

export function usePrint(): PrintContextValue {
  const context = useContext(PrintContext);
  if (!context) throw new Error("usePrint must be used inside PrintProvider");
  return context;
}
