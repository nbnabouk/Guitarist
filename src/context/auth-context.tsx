"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import type { User } from "@/lib/types/database";
import { createClient } from "@/lib/supabase/client";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isDemoMode: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, displayName: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export { AuthContext };
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    if (!supabase) {
      setIsDemoMode(true);
      setUser({
        id: "demo-user",
        email: "demo@guitar-ear.local",
        displayName: "Demo User",
        avatarUrl: null,
        preferredNotation: "solfege",
        isPremium: false,
        coins: 50,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      setIsLoading(false);
      return;
    }

    supabase.auth.getUser().then(({ data: { user: u } }) => {
      if (u) {
        setUser({
          id: u.id,
          email: u.email ?? "",
          displayName: u.user_metadata?.full_name ?? u.user_metadata?.name ?? "",
          avatarUrl: u.user_metadata?.avatar_url ?? null,
          preferredNotation: "solfege",
          isPremium: false,
          coins: 0,
          createdAt: new Date(u.created_at),
          updatedAt: new Date(),
        });
      }
      setIsLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          email: session.user.email ?? "",
          displayName:
            session.user.user_metadata?.full_name ??
            session.user.user_metadata?.name ??
            "",
          avatarUrl: session.user.user_metadata?.avatar_url ?? null,
          preferredNotation: "solfege",
          isPremium: false,
          coins: 0,
          createdAt: new Date(session.user.created_at),
          updatedAt: new Date(),
        });
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const login = async (email: string, password: string) => {
    if (!supabase) return;
    await supabase.auth.signInWithPassword({ email, password });
    router.push("/dashboard");
  };

  const signup = async (
    email: string,
    password: string,
    displayName: string
  ) => {
    if (!supabase) return;
    await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: displayName } },
    });
    router.push("/onboarding");
  };

  const logout = async () => {
    if (supabase) await supabase.auth.signOut();
    setUser(null);
    if (isDemoMode) {
      setIsDemoMode(false);
      setUser(null);
    }
    router.push("/");
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    isDemoMode: isDemoMode || !supabase,
    login,
    signup,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
