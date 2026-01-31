"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { Streak } from "@/lib/types/database";

interface ProgressContextType {
  streak: number;
  longestStreak: number;
  coins: number;
  points: number;
  completedLevels: Set<string>;
  markLevelComplete: (levelId: string, stars: number) => void;
  addCoins: (amount: number) => void;
  addPoints: (amount: number) => void;
}

const ProgressContext = createContext<ProgressContextType | null>(null);

export { ProgressContext };
export function ProgressProvider({ children }: { children: ReactNode }) {
  const [streak, setStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [coins, setCoins] = useState(50);
  const [points, setPoints] = useState(0);
  const [completedLevels, setCompletedLevels] = useState<Set<string>>(
    () => new Set()
  );

  const markLevelComplete = useCallback(
    (levelId: string, stars: number) => {
      setCompletedLevels((prev) => new Set(prev).add(levelId));
      setStreak((s) => {
        const newStreak = s + 1;
        setLongestStreak((ls) => Math.max(ls, newStreak));
        return newStreak;
      });
      setCoins((c) => c + 10);
      setPoints((p) => p + 10 * Math.max(1, stars));
    },
    []
  );

  const addCoins = useCallback((amount: number) => {
    setCoins((c) => c + amount);
  }, []);

  const addPoints = useCallback((amount: number) => {
    setPoints((p) => p + amount);
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        streak,
        longestStreak,
        coins,
        points,
        completedLevels,
        markLevelComplete,
        addCoins,
        addPoints,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx)
    throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
