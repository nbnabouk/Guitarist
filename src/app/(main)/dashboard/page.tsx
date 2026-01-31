"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Music2, Zap, Lock } from "lucide-react";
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
import type { Module, Level } from "@/lib/types/database";

const icons: Record<string, React.ReactNode> = {
  music: <Music2 className="size-8" />,
  zap: <Zap className="size-8" />,
};

export default function DashboardPage() {
  const { completedLevels } = useProgress();
  const [modules, setModules] = useState<Module[]>([]);

  useEffect(() => {
    setModules(
      MOCK_MODULES.map((m) => ({
        ...m,
        levels: MOCK_LEVELS[m.id] ?? [],
      }))
    );
  }, []);

  const getModuleProgress = (moduleId: string) => {
    const levels = MOCK_LEVELS[moduleId] ?? [];
    const completed = levels.filter((l) => completedLevels.has(l.id)).length;
    return { completed, total: levels.length };
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Let&apos;s practice!</h1>
        <p className="text-muted-foreground">
          Choose a module to start your ear training.
        </p>
      </div>

      <div className="space-y-4">
        {modules.map((module) => {
          const { completed, total } = getModuleProgress(module.id);
          const progress = total > 0 ? (completed / total) * 100 : 0;

          return (
            <Link key={module.id} href={`/module/${module.id}`}>
              <Card
                className={`transition-all hover:shadow-md ${
                  module.isLocked ? "opacity-60" : ""
                }`}
              >
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="flex size-14 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-900/30">
                    {icons[module.icon] ?? <Music2 className="size-8" />}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="flex items-center gap-2">
                      {module.title}
                      {module.isLocked && (
                        <Lock className="size-4 text-muted-foreground" />
                      )}
                    </CardTitle>
                    <CardDescription>{module.description}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-amber-500 transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="ml-3 text-sm text-muted-foreground">
                      {completed}/{total}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
