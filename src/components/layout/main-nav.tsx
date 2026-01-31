"use client";

import Link from "next/link";
import { Flame, Coins, Home, User, Settings } from "lucide-react";
import { useProgress } from "@/context/progress-context";
import { useAuth } from "@/context/auth-context";

function NavLink({
  href,
  icon,
  children,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex flex-1 items-center justify-center gap-2 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      {icon}
      {children}
    </Link>
  );
}

export function MainNav() {
  const { streak, coins } = useProgress();
  const { isDemoMode } = useAuth();

  return (
    <>
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 font-semibold text-foreground"
          >
            <span className="text-amber-600">🎸</span>
            Guitar Ear
          </Link>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 rounded-lg bg-amber-100 px-3 py-1.5 dark:bg-amber-900/30">
              <Flame className="size-5 text-amber-600" />
              <span className="font-medium">{streak}</span>
            </div>
            <div className="flex items-center gap-3 rounded-lg bg-amber-100 px-3 py-1.5 dark:bg-amber-900/30">
              <Coins className="size-5 text-amber-600" />
              <span className="font-medium">{coins}</span>
            </div>
          </div>
        </div>

        <nav className="border-t">
          <div className="mx-auto flex max-w-4xl justify-around">
            <NavLink href="/dashboard" icon={<Home />}>
              Home
            </NavLink>
            <NavLink href="/profile" icon={<User />}>
              Profile
            </NavLink>
            <NavLink href="/settings" icon={<Settings />}>
              Settings
            </NavLink>
          </div>
        </nav>

        {isDemoMode && (
          <div className="bg-amber-200/80 px-4 py-2 text-center text-sm font-medium text-amber-900 dark:bg-amber-900/50 dark:text-amber-200">
            Demo mode — no Supabase configured
          </div>
        )}
      </header>
    </>
  );
}
