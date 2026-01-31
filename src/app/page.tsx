import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Music2, Zap, Languages } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-100 dark:from-zinc-950 dark:to-zinc-900">
      <main className="mx-auto max-w-4xl px-6 py-16">
        <section className="mb-20 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-amber-200/50 px-4 py-2 text-sm font-medium text-amber-900 dark:bg-amber-900/30 dark:text-amber-200">
            <Music2 className="size-4" />
            Ear Training for Guitar
          </div>
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
            Train Your Ear.
            <br />
            <span className="text-amber-600 dark:text-amber-500">
              Learn the Notes.
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-xl text-muted-foreground">
            Recognize chords by sound. Supports both English (C, D, E) and
            Solfège (Do, Ré, Mi) notation—choose what you know.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="h-12 px-8 text-base">
              <Link href="/login">Get Started</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-8">
              <Link href="/dashboard">Try Demo</Link>
            </Button>
          </div>
        </section>

        <section className="grid gap-8 sm:grid-cols-3">
          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <Zap className="mb-4 size-10 text-amber-500" />
            <h3 className="mb-2 font-semibold">Gamified Learning</h3>
            <p className="text-sm text-muted-foreground">
              Streaks, coins, and badges keep you motivated every day.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <Languages className="mb-4 size-10 text-amber-500" />
            <h3 className="mb-2 font-semibold">Bilingual</h3>
            <p className="text-sm text-muted-foreground">
              English or Solfège—pick your preferred notation system.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <Music2 className="mb-4 size-10 text-amber-500" />
            <h3 className="mb-2 font-semibold">Listen First</h3>
            <p className="text-sm text-muted-foreground">
              Identify chords by sound, not just finger positions.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
