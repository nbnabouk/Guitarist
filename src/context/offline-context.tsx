"use client";

// Placeholder - OfflineContext
import { createContext, type ReactNode } from "react";

const OfflineContext = createContext<unknown>(null);
export { OfflineContext };
export function OfflineProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
