import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { CareerPersona } from "../types/career";
import { personaById, personas } from "../utils/data";

interface PersonaContextValue {
  persona: CareerPersona;
  setPersonaId: (id: string) => void;
}

const PersonaContext = createContext<PersonaContextValue | null>(null);
const DEFAULT_PERSONA = "product";

export function PersonaProvider({ children }: { children: ReactNode }) {
  const [personaId, setPersonaId] = useState(DEFAULT_PERSONA);
  const value = useMemo<PersonaContextValue>(
    () => ({ persona: personaById.get(personaId) ?? personas[0], setPersonaId }),
    [personaId],
  );
  return <PersonaContext.Provider value={value}>{children}</PersonaContext.Provider>;
}

export function usePersona(): PersonaContextValue {
  const context = useContext(PersonaContext);
  if (!context) throw new Error("usePersona must be used inside PersonaProvider");
  return context;
}
