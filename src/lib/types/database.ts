export type Notation = "english" | "solfege";
export type ExerciseType = "multiple_choice" | "type_answer";
export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface User {
  id: string;
  email: string;
  displayName: string;
  avatarUrl: string | null;
  preferredNotation: Notation;
  isPremium: boolean;
  coins: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Streak {
  id: string;
  userId: string;
  currentStreak: number;
  longestStreak: number;
  lastPracticeDate: Date | null;
  freezePasses: number;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  orderIndex: number;
  icon: string;
  levels?: Level[];
  isLocked: boolean;
}

export interface Level {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  orderIndex: number;
  difficulty: Difficulty;
  pointsReward: number;
  showDiagrams: boolean;
  isCompleted: boolean;
  isLocked: boolean;
  stars: 0 | 1 | 2 | 3;
}

export interface Exercise {
  id: string;
  levelId: string;
  type: ExerciseType;
  chordEnglish: string;
  chordSolfege: string;
  audioUrl: string;
  diagramUrl: string | null;
  orderIndex: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  iconUrl: string;
  requirementType: "streak" | "levels_completed" | "points" | "perfect_score";
  requirementValue: number;
  isEarned: boolean;
  earnedAt: Date | null;
}

export interface UserProgress {
  id: string;
  userId: string;
  levelId: string;
  completed: boolean;
  score: number;
  attempts: number;
  completedAt: Date | null;
}

export interface Chord {
  english: string;
  solfege: string;
  audioFile: string;
  diagramFile: string;
}
