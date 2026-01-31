import type { Module, Level, Exercise } from "@/lib/types/database";
import { CHORDS } from "@/lib/constants/chords";

const m1 = "mod-1";
const m2 = "mod-2";
const l1 = "lvl-1-1";
const l2 = "lvl-1-2";
const l3 = "lvl-1-3";

export const MOCK_MODULES: Module[] = [
  {
    id: m1,
    title: "Meet the Notes",
    description: "Learn to recognize each note by ear",
    orderIndex: 1,
    icon: "music",
    isLocked: false,
  },
  {
    id: m2,
    title: "Quick Ears",
    description: "Speed rounds to train your reflexes",
    orderIndex: 2,
    icon: "zap",
    isLocked: false,
  },
];

export const MOCK_LEVELS: Record<string, Level[]> = {
  [m1]: [
    {
      id: l1,
      moduleId: m1,
      title: "Hello, Do!",
      description: "Recognize the note C (Do)",
      orderIndex: 1,
      difficulty: "beginner",
      pointsReward: 10,
      showDiagrams: true,
      isCompleted: false,
      isLocked: false,
      stars: 0,
    },
    {
      id: l2,
      moduleId: m1,
      title: "Meet Ré",
      description: "Recognize the note D (Ré)",
      orderIndex: 2,
      difficulty: "beginner",
      pointsReward: 10,
      showDiagrams: true,
      isCompleted: false,
      isLocked: false,
      stars: 0,
    },
    {
      id: l3,
      moduleId: m1,
      title: "Say Mi",
      description: "Recognize the note E (Mi)",
      orderIndex: 3,
      difficulty: "beginner",
      pointsReward: 10,
      showDiagrams: true,
      isCompleted: false,
      isLocked: false,
      stars: 0,
    },
  ],
  [m2]: [
    {
      id: "lvl-2-1",
      moduleId: m2,
      title: "Speed Round 1",
      description: "Quick identification",
      orderIndex: 1,
      difficulty: "intermediate",
      pointsReward: 15,
      showDiagrams: true,
      isCompleted: false,
      isLocked: false,
      stars: 0,
    },
  ],
};

function createExercises(levelId: string, chords: typeof CHORDS): Exercise[] {
  return chords.slice(0, 5).map((c, i) => ({
    id: `ex-${levelId}-${i}`,
    levelId,
    type: "multiple_choice" as const,
    chordEnglish: c.english,
    chordSolfege: c.solfege,
    audioUrl: `/audio/${c.audioFile}`,
    diagramUrl: null,
    orderIndex: i,
  }));
}

export const MOCK_EXERCISES: Record<string, Exercise[]> = {
  [l1]: createExercises(l1, CHORDS),
  [l2]: createExercises(l2, CHORDS),
  [l3]: createExercises(l3, CHORDS),
  "lvl-2-1": createExercises("lvl-2-1", CHORDS),
};
