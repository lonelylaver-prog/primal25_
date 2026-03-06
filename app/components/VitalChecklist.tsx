"use client";

import { useCallback, useEffect, useState } from "react";
import { Check } from "lucide-react";
import { cn, getTodayKey, loadChecklistForDate, saveChecklistForDate } from "../lib/utils";
import { getChecklistItemsForDate, type ChecklistItem } from "../lib/checklist";

export function getCheckedForDate(dateKey: string, items: ChecklistItem[]): Record<string, boolean> {
  const stored = loadChecklistForDate(dateKey);
  const out: Record<string, boolean> = {};
  for (const it of items) {
    out[it.id] = stored[it.id] ?? false;
  }
  return out;
}

export function isDayFullyCompleted(dateKey: string, items: ChecklistItem[]): boolean {
  const checked = getCheckedForDate(dateKey, items);
  if (items.length === 0) return false;
  return items.every((it) => checked[it.id]);
}

export function VitalChecklist() {
  const [mounted, setMounted] = useState(false);
  const [todayKey, setTodayKey] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [celebrate, setCelebrate] = useState(false);

  const items = date ? getChecklistItemsForDate(date) : [];

  useEffect(() => {
    const now = new Date();
    const key = getTodayKey();
    setTodayKey(key);
    setDate(now);
    const dayItems = getChecklistItemsForDate(now);
    const stored = loadChecklistForDate(key);
    const initial: Record<string, boolean> = {};
    for (const it of dayItems) {
      initial[it.id] = stored[it.id] ?? false;
    }
    setChecked(initial);
    setMounted(true);
  }, []);

  const toggle = useCallback(
    (id: string) => {
      const key = todayKey || getTodayKey();
      setChecked((prev) => {
        const next = { ...prev, [id]: !prev[id] };
        saveChecklistForDate(key, next);
        const prevAll = items.length > 0 && items.every((it) => !!prev[it.id]);
        const nextAll = items.length > 0 && items.every((it) => !!next[it.id]);
        if (!prevAll && nextAll) {
          setCelebrate(true);
          window.setTimeout(() => setCelebrate(false), 2200);
        }
        return next;
      });
    },
    [todayKey, items]
  );

  const completed = items.filter((it) => checked[it.id]).length;
  const total = items.length;
  const progressPercent = total ? Math.round((completed / total) * 100) : 0;

  if (!mounted) {
    return (
      <div className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Чеклист на день</h2>
        <p className="py-6 text-center text-sm text-zinc-400">Загрузка…</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Чеклист на день</h2>
        <span className="text-sm font-medium text-green-400">{completed}/{total}</span>
      </div>

      <div className="space-y-2">
        {items.map((item) => {
          const isChecked = !!checked[item.id];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className={cn(
                "w-full rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-4 text-left transition-colors",
                "hover:border-green-400/30 focus:outline-none focus:ring-2 focus:ring-green-400/40"
              )}
            >
              <div className="flex items-center gap-4">
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2",
                    isChecked ? "border-green-400 bg-green-400 text-black" : "border-zinc-600"
                  )}
                >
                  {isChecked ? <Check className="h-4 w-4" strokeWidth={3} /> : null}
                </span>
                <span className={cn("flex-1 font-medium", isChecked ? "text-zinc-500 line-through" : "text-white")}>
                  {item.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full rounded-full bg-green-400 transition-[width] duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="mt-1.5 text-center text-xs text-zinc-500">
          {progressPercent}% выполнено · сохраняется автоматически
        </p>
      </div>

      {celebrate && (
        <div className="rounded-xl border border-green-400/30 bg-green-400/10 px-4 py-3 text-center">
          <p className="text-sm font-semibold text-green-400">🎉 Отлично сработано!</p>
          <p className="mt-0.5 text-xs text-zinc-400">День закрыт. Так держать.</p>
        </div>
      )}
    </div>
  );
}
