"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, Star, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MOCK_MODULES, MOCK_LEVELS } from "@/lib/data/mock";
import { useProgress } from "@/context/progress-context";

export default function ModulePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const moduleId = params.id;

  const module = MOCK_MODULES.find((m) => m.id === moduleId);
  const levels = MOCK_LEVELS[moduleId] ?? [];
  const { completedLevels } = useProgress();

  if (!module) {
    return (
      <div className="p-6">
        <p>Module not found.</p>
        <Button variant="link" onClick={() => router.push("/dashboard")}>
          Back to dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard">
            <ChevronLeft />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">{module.title}</h1>
          <p className="text-muted-foreground">{module.description}</p>
        </div>
      </div>

      <div className="space-y-3">
        {levels.map((level, idx) => {
          const isCompleted = completedLevels.has(level.id);
          const isLocked =
            level.isLocked ||
            (idx > 0 && !completedLevels.has(levels[idx - 1]?.id ?? ""));

          return (
            <Link
              key={level.id}
              href={isLocked ? "#" : `/level/${level.id}`}
              className={isLocked ? "pointer-events-none" : ""}
            >
              <Card
                className={`transition-all ${
                  isLocked ? "opacity-60" : "hover:shadow-md"
                }`}
              >
                <CardHeader className="flex flex-row items-center gap-4 py-4">
                  <div
                    className={`flex size-12 items-center justify-center rounded-full font-bold ${
                      isCompleted
                        ? "bg-amber-500 text-white"
                        : isLocked
                          ? "bg-muted text-muted-foreground"
                          : "bg-amber-100 text-amber-700 dark:bg-amber-900/30"
                    }`}
                  >
                    {isLocked ? (
                      <Lock className="size-5" />
                    ) : (
                      idx + 1
                    )}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{level.title}</CardTitle>
                    <CardDescription>{level.description}</CardDescription>
                  </div>
                  {isCompleted && (
                    <div className="flex gap-1">
                      {[1, 2, 3].map((i) => (
                        <Star
                          key={i}
                          className={`size-5 ${
                            i <= level.stars
                              ? "fill-amber-500 text-amber-500"
                              : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
