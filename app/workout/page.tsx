"use client";

import { useState, useEffect, useCallback } from "react";
import { Dumbbell, Info, Check, Flame, ChevronDown } from "lucide-react";
import { cn, getTodayKey, STORAGE_KEYS } from "@/lib/utils";
import { loadWorkoutExercisesByPlan, saveWorkoutExercise } from "@/lib/utils";
import { WORKOUT_A, WORKOUT_B, WARMUP_STEPS, type Exercise } from "@/data/workouts";

function loadWorkoutLogs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.WORKOUT_LOGS);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveWorkoutLog(dateKey: string) {
  if (typeof window === "undefined") return;
  try {
    const logs = loadWorkoutLogs();
    if (logs.includes(dateKey)) return;
    logs.push(dateKey);
    logs.sort();
    localStorage.setItem(STORAGE_KEYS.WORKOUT_LOGS, JSON.stringify(logs));
  } catch {}
}

function ExerciseRow({
  exercise,
  checked,
  onToggle,
}: {
  exercise: Exercise;
  checked: boolean;
  onToggle: () => void;
}) {
  const [showTip, setShowTip] = useState(false);

  return (
    <div
      className={cn(
        "rounded-xl border border-zinc-800 bg-zinc-900/80 p-4 transition-all",
        checked && "opacity-40 grayscale"
      )}
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={onToggle}
          className={cn(
            "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 transition-colors",
            checked
              ? "border-green-400 bg-green-400 text-black"
              : "border-zinc-500 bg-transparent hover:border-green-400/50"
          )}
          aria-label={checked ? "Снять отметку" : "Отметить выполненным"}
        >
          {checked && <Check className="h-4 w-4" strokeWidth={3} />}
        </button>
        <div className="min-w-0 flex-1">
          <p className={cn("font-semibold", checked ? "text-zinc-500 line-through" : "text-white")}>
            {exercise.title}
          </p>
          <p className="mt-1 text-sm text-zinc-400">
            {exercise.setsReps}
            {exercise.weight !== "—" && ` · ${exercise.weight}`}
          </p>
          {showTip && (
            <p className="mt-3 border-t border-zinc-700 pt-3 text-sm text-zinc-400">
              {exercise.techTip}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setShowTip((s) => !s)}
          className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-800 hover:text-green-400"
          aria-label="Подсказка"
        >
          <Info className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export default function WorkoutPage() {
  const [active, setActive] = useState<"A" | "B">("A");
  const [loggedToday, setLoggedToday] = useState(false);
  const [exerciseChecked, setExerciseChecked] = useState<Record<string, boolean>>({});
  const [warmupOpen, setWarmupOpen] = useState(false);

  const plan = active === "A" ? WORKOUT_A : WORKOUT_B;
  const todayKey = getTodayKey();

  useEffect(() => {
    setLoggedToday(loadWorkoutLogs().includes(todayKey));
  }, [todayKey]);

  useEffect(() => {
    setExerciseChecked(loadWorkoutExercisesByPlan(todayKey, active));
  }, [todayKey, active]);

  const toggleExercise = useCallback(
    (exerciseId: string) => {
      const next = !exerciseChecked[exerciseId];
      setExerciseChecked((prev) => ({ ...prev, [exerciseId]: next }));
      saveWorkoutExercise(todayKey, active, exerciseId, next);
    },
    [todayKey, active, exerciseChecked]
  );

  const handleLog = () => {
    saveWorkoutLog(todayKey);
    setLoggedToday(true);
  };

  return (
    <div className="px-4 pt-6 pb-24">
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-white">Тренировки</h1>
        <p className="mt-1 text-zinc-400">Выбери план и отметь выполнение</p>
      </header>

      <div className="mb-6 flex gap-2 rounded-xl bg-zinc-900 p-1">
        {([WORKOUT_A, WORKOUT_B] as const).map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => setActive(w.id)}
            className={cn(
              "flex-1 rounded-lg py-3 font-medium transition-all",
              active === w.id
                ? "bg-green-400 text-black"
                : "text-zinc-500 hover:text-white"
            )}
          >
            {w.name}
          </button>
        ))}
      </div>

      <div className="mb-6 overflow-hidden rounded-xl border border-zinc-700 bg-zinc-900">
        <button
          type="button"
          onClick={() => setWarmupOpen((o) => !o)}
          className="flex w-full items-center justify-between px-4 py-3 text-left text-white"
          aria-expanded={warmupOpen}
        >
          <span className="flex items-center gap-2 font-semibold text-green-400">
            <Flame className="h-5 w-5" />
            🔥 Разминка
          </span>
          <ChevronDown
            className={cn("h-5 w-5 text-zinc-500 transition-transform", warmupOpen && "rotate-180")}
          />
        </button>
        {warmupOpen && (
          <ul className="border-t border-zinc-700 px-4 py-3 space-y-1.5 text-sm text-zinc-400">
            {WARMUP_STEPS.map((step) => (
              <li key={step}>• {step}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="space-y-3">
        {plan.exercises.map((ex) => (
          <ExerciseRow
            key={ex.id}
            exercise={ex}
            checked={!!exerciseChecked[ex.id]}
            onToggle={() => toggleExercise(ex.id)}
          />
        ))}
      </div>

      <div className="mt-6">
        <button
          type="button"
          onClick={handleLog}
          disabled={loggedToday}
          className={cn(
            "flex w-full items-center justify-center gap-2 rounded-xl py-4 font-semibold transition-all",
            loggedToday
              ? "bg-green-400/20 text-green-400"
              : "bg-green-400 text-black hover:opacity-90"
          )}
        >
          {loggedToday ? (
            <>
              <Check className="h-5 w-5" />
              Тренировка за сегодня записана
            </>
          ) : (
            <>
              <Dumbbell className="h-5 w-5" />
              Записать тренировку
            </>
          )}
        </button>
      </div>
    </div>
  );
}
