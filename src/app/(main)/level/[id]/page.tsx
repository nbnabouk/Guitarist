"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, Volume2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MOCK_EXERCISES, MOCK_LEVELS } from "@/lib/data/mock";
import { useNotation } from "@/context/notation-context";
import { useProgress } from "@/context/progress-context";
import { useAudio } from "@/hooks/use-audio";
import { cn } from "@/lib/utils";
import type { Exercise } from "@/lib/types/database";
import { CHORDS } from "@/lib/constants/chords";

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function getChoices(
  correct: Exercise,
  count: number = 4
): { exercise: Exercise; label: string }[] {
  const others = CHORDS.filter(
    (c) => c.english !== correct.chordEnglish
  ).slice(0, count - 1);
  const choices = [
    { exercise: correct, label: `${correct.chordSolfege} / ${correct.chordEnglish}` },
    ...others.map((c) => ({
      exercise: {
        ...correct,
        chordEnglish: c.english,
        chordSolfege: c.solfege,
      } as Exercise,
      label: `${c.solfege} / ${c.english}`,
    })),
  ];
  return shuffle(choices);
}

export default function LevelPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const levelId = params.id;

  const level = Object.values(MOCK_LEVELS)
    .flat()
    .find((l) => l.id === levelId);
  const exercises = MOCK_EXERCISES[levelId] ?? [];

  const { getChordDisplay } = useNotation();
  const { playChord } = useAudio();
  const { markLevelComplete } = useProgress();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [choices, setChoices] = useState<
    { exercise: Exercise; label: string }[]
  >([]);
  const [hasPlayed, setHasPlayed] = useState(false);

  const currentExercise = exercises[currentIndex];
  const isLastExercise = currentIndex >= exercises.length - 1;

  useEffect(() => {
    if (currentExercise) {
      setChoices(getChoices(currentExercise));
      setSelectedChoice(null);
      setShowFeedback(false);
      setHasPlayed(false);
    }
  }, [currentIndex, currentExercise?.id]);

  const handlePlay = () => {
    if (currentExercise) {
      playChord(currentExercise.chordEnglish);
      setHasPlayed(true);
    }
  };

  const handleSelect = (choice: { exercise: Exercise; label: string }) => {
    if (showFeedback) return;

    setSelectedChoice(choice.label);
    const correct =
      choice.exercise.chordEnglish === currentExercise.chordEnglish;

    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore((s) => s + 1);
    }
  };

  const handleContinue = () => {
    if (isLastExercise) {
      const finalScore = score + (isCorrect ? 1 : 0);
      const pct = finalScore / exercises.length;
      const stars = (pct >= 1 ? 3 : pct >= 0.8 ? 2 : pct >= 0.6 ? 1 : 0) as 0 | 1 | 2 | 3;
      markLevelComplete(levelId, Math.max(1, stars));
      router.push(`/level/${levelId}/complete`);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  if (!level || exercises.length === 0) {
    return (
      <div className="p-6">
        <p>Level not found.</p>
        <Button variant="link" onClick={() => router.push("/dashboard")}>
          Back to dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="flex min-h-[80vh] flex-col p-6">
      <div className="mb-6 flex items-center justify-between">
        <Button variant="ghost" size="icon" asChild>
          <Link href={`/module/${level.moduleId}`}>
            <ChevronLeft />
          </Link>
        </Button>
        <span className="text-sm text-muted-foreground">
          {currentIndex + 1} / {exercises.length}
        </span>
      </div>

      <div className="mb-8 flex-1">
        <div className="mb-8 flex justify-center">
          <Button
            size="lg"
            variant="outline"
            className="size-24 rounded-full"
            onClick={handlePlay}
            aria-label="Play chord"
          >
            <Volume2 className="size-10" />
          </Button>
        </div>

        {!hasPlayed && (
          <p className="mb-6 text-center text-muted-foreground">
            Tap the speaker to hear the chord
          </p>
        )}

        {showFeedback ? (
          <div className="space-y-6">
            <div
              className={cn(
                "rounded-xl border-2 p-6 text-center",
                isCorrect
                  ? "border-green-500 bg-green-50 dark:bg-green-950/30"
                  : "border-red-500 bg-red-50 dark:bg-red-950/30"
              )}
            >
              {isCorrect ? (
                <Check className="mx-auto mb-2 size-12 text-green-600" />
              ) : (
                <X className="mx-auto mb-2 size-12 text-red-600" />
              )}
              <p className="font-bold">
                {isCorrect ? "Correct!" : "Not quite"}
              </p>
              {!isCorrect && (
                <p className="mt-1 text-muted-foreground">
                  The correct answer was {currentExercise.chordSolfege} /{" "}
                  {currentExercise.chordEnglish}
                </p>
              )}
            </div>
            <Button
              className="w-full"
              size="lg"
              onClick={handleContinue}
            >
              {isLastExercise ? "See Results" : "Continue"}
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {choices.map((choice) => (
              <Button
                key={choice.label}
                variant="outline"
                size="lg"
                className="h-16 text-base"
                onClick={() => handleSelect(choice)}
                disabled={!!selectedChoice}
              >
                {choice.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
