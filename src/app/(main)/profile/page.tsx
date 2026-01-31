"use client";

import { useAuth } from "@/context/auth-context";
import { useProgress } from "@/context/progress-context";
import { Flame, Coins, Star } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ProfilePage() {
  const { user, isDemoMode } = useAuth();
  const { streak, longestStreak, coins, points, completedLevels } =
    useProgress();

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Profile</h1>
        <p className="text-muted-foreground">
          {user?.displayName ?? "User"}
          {isDemoMode && " (Demo)"}
        </p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Stats</CardTitle>
            <CardDescription>Your progress</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Flame className="size-5 text-amber-600" />
                Current streak
              </span>
              <span className="font-bold">{streak} days</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Flame className="size-5 text-amber-600" />
                Longest streak
              </span>
              <span className="font-bold">{longestStreak} days</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Coins className="size-5 text-amber-600" />
                Coins
              </span>
              <span className="font-bold">{coins}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Star className="size-5 text-amber-600" />
                Points
              </span>
              <span className="font-bold">{points}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Levels completed</span>
              <span className="font-bold">{completedLevels.size}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
