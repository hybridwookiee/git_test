export type ModuleId = "rebuild" | "rehab" | "diet";

export interface RebuildProject {
  id: string;
  name: string;
  address: string;
  phase: string;
  progress: number;
  budget: number;
  spent: number;
  nextMilestone: string;
  dueDate: string;
  proofCount: number;
}

export interface RebuildMilestone {
  id: string;
  projectId: string;
  title: string;
  status: "pending" | "in_progress" | "complete";
  dueDate: string;
  notes: string;
}

export interface RehabSession {
  id: string;
  date: string;
  exercise: string;
  sets: number;
  reps: number;
  painBefore: number;
  painAfter: number;
  completed: boolean;
  notes: string;
}

export interface RehabGoal {
  id: string;
  title: string;
  target: string;
  progress: number;
  dueDate: string;
}

export interface MealEntry {
  id: string;
  date: string;
  meal: "breakfast" | "lunch" | "dinner" | "snack";
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface DietGoals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  water: number;
}

export interface LifeData {
  rebuildProjects: RebuildProject[];
  rebuildMilestones: RebuildMilestone[];
  rehabSessions: RehabSession[];
  rehabGoals: RehabGoal[];
  meals: MealEntry[];
  dietGoals: DietGoals;
  waterToday: number;
}
