"use client";

// Placeholder - OfflineContext
import { createContext, type ReactNode } from "react";

export const OfflineContext = createContext(null);
export function OfflineProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
