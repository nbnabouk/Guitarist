"use client";

import { useNotation } from "@/context/notation-context";
import { useAuth } from "@/context/auth-context";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Notation } from "@/lib/types/database";

export default function SettingsPage() {
  const { preferredNotation, setNotation } = useNotation();
  const { isDemoMode, logout } = useAuth();

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your preferences</p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Notation</CardTitle>
            <CardDescription>
              Choose how chords are displayed (e.g. Do vs C)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Button
                variant={preferredNotation === "solfege" ? "default" : "outline"}
                onClick={() => setNotation("solfege")}
              >
                Solfège (Do, Ré, Mi)
              </Button>
              <Button
                variant={preferredNotation === "english" ? "default" : "outline"}
                onClick={() => setNotation("english")}
              >
                English (C, D, E)
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>
              {isDemoMode
                ? "Demo mode — sign in when Supabase is configured"
                : "Manage your account"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline">
              <Link href={isDemoMode ? "/login" : "/"}>
                {isDemoMode ? "Configure auth" : "Log out"}
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
