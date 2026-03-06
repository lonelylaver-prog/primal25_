import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const STORAGE_KEYS = {
  VITAL_CHECKLIST: "primal25_vital_checklist",
  WORKOUT_LOGS: "primal25_workout_logs",
  WORKOUT_EXERCISES: "primal25_workout_exercises",
} as const;

export function getTodayKey() {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
}

export function loadChecklistForDate(dateKey: string): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.VITAL_CHECKLIST);
    if (!raw) return {};
    const data = JSON.parse(raw) as Record<string, Record<string, boolean>>;
    return data[dateKey] ?? {};
  } catch {
    return {};
  }
}

export function saveChecklistForDate(dateKey: string, checked: Record<string, boolean>) {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.VITAL_CHECKLIST);
    const data = raw ? (JSON.parse(raw) as Record<string, Record<string, boolean>>) : {};
    data[dateKey] = checked;
    localStorage.setItem(STORAGE_KEYS.VITAL_CHECKLIST, JSON.stringify(data));
  } catch {}
}

export type WorkoutExerciseState = Record<string, Record<string, boolean>>;

export function loadWorkoutExercisesByPlan(dateKey: string, planId: "A" | "B"): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.WORKOUT_EXERCISES);
    if (!raw) return {};
    const data = JSON.parse(raw) as Record<string, WorkoutExerciseState>;
    return data[dateKey]?.[planId] ?? {};
  } catch {
    return {};
  }
}

export function saveWorkoutExercise(dateKey: string, planId: "A" | "B", exerciseId: string, done: boolean) {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.WORKOUT_EXERCISES);
    const data = raw ? (JSON.parse(raw) as Record<string, WorkoutExerciseState>) : {};
    if (!data[dateKey]) data[dateKey] = { A: {}, B: {} };
    if (!data[dateKey][planId]) data[dateKey][planId] = {};
    data[dateKey][planId][exerciseId] = done;
    localStorage.setItem(STORAGE_KEYS.WORKOUT_EXERCISES, JSON.stringify(data));
  } catch {}
}
