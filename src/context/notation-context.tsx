"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { Notation } from "@/lib/types/database";

interface NotationContextType {
  preferredNotation: Notation;
  setNotation: (notation: Notation) => void;
  getChordDisplay: (
    chordEnglish: string,
    chordSolfege: string
  ) => { primary: string; secondary: string };
}

const NotationContext = createContext<NotationContextType | null>(null);

export { NotationContext };
export function NotationProvider({ children }: { children: ReactNode }) {
  const [preferredNotation, setPreferredNotation] = useState<Notation>(
    "solfege"
  );

  const setNotation = useCallback((notation: Notation) => {
    setPreferredNotation(notation);
  }, []);

  const getChordDisplay = useCallback(
    (chordEnglish: string, chordSolfege: string) => {
      if (preferredNotation === "solfege") {
        return { primary: chordSolfege, secondary: chordEnglish };
      }
      return { primary: chordEnglish, secondary: chordSolfege };
    },
    [preferredNotation]
  );

  return (
    <NotationContext.Provider
      value={{ preferredNotation, setNotation, getChordDisplay }}
    >
      {children}
    </NotationContext.Provider>
  );
}

export function useNotation() {
  const ctx = useContext(NotationContext);
  if (!ctx) throw new Error("useNotation must be used within NotationProvider");
  return ctx;
}
