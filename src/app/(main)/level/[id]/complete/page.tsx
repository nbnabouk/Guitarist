"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { Star, Coins, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MOCK_LEVELS } from "@/lib/data/mock";
import { useProgress } from "@/context/progress-context";

export default function LevelCompletePage() {
  const params = useParams<{ id: string }>();
  const levelId = params.id;

  const level = Object.values(MOCK_LEVELS)
    .flat()
    .find((l) => l.id === levelId);
  const { coins, points, streak } = useProgress();

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center p-6">
      <div className="mb-8 text-center">
        <Trophy className="mx-auto mb-4 size-16 text-amber-500" />
        <h1 className="text-3xl font-bold">Level Complete!</h1>
        <p className="mt-2 text-muted-foreground">
          {level?.title ?? "Great job!"}
        </p>
      </div>

      <Card className="mb-8 w-full max-w-sm">
        <CardHeader>
          <CardTitle>Rewards</CardTitle>
          <CardDescription>You earned</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Star className="size-5 fill-amber-500 text-amber-500" />
              Stars
            </span>
            <span className="font-bold">3</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Coins className="size-5 text-amber-600" />
              Coins
            </span>
            <span className="font-bold">+10</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Trophy className="size-5 text-amber-600" />
              Streak
            </span>
            <span className="font-bold">{streak} days</span>
          </div>
        </CardContent>
      </Card>

      <div className="flex w-full max-w-sm flex-col gap-3">
        <Button asChild size="lg">
          <Link href={`/module/${level?.moduleId ?? ""}`}>
            Continue
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/dashboard">Dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
