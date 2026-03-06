"use client";

import { useMemo, useState, useEffect } from "react";
import { Check, Cake, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { getChecklistItemsForDate } from "@/lib/checklist";
import { loadChecklistForDate, getTodayKey } from "@/lib/utils";

const START = "2026-03-06";
const END = "2026-04-15";
const BIRTHDAY = "2026-04-15";

function getDatesInRange(start: string, end: string): string[] {
  const out: string[] = [];
  const d = new Date(start + "T12:00:00");
  const endDate = new Date(end + "T12:00:00");
  while (d <= endDate) {
    out.push(d.toISOString().slice(0, 10));
    d.setDate(d.getDate() + 1);
  }
  return out;
}

function isDateComplete(dateKey: string): boolean {
  const date = new Date(dateKey + "T12:00:00");
  const items = getChecklistItemsForDate(date);
  if (items.length === 0) return false;
  const checked = loadChecklistForDate(dateKey);
  return items.every((it) => checked[it.id]);
}

const WEEKDAY_LABELS = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];

export default function CalendarPage() {
  const [todayKey, setTodayKey] = useState("");
  const [mounted, setMounted] = useState(false);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    setTodayKey(getTodayKey());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const onFocus = () => setRefresh((r) => r + 1);
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [mounted]);

  const dates = useMemo(() => getDatesInRange(START, END), []);

  const firstDay = useMemo(() => {
    const d = new Date(START + "T12:00:00");
    return d.getDay();
  }, []);

  const completedSet = useMemo(() => {
    if (!mounted) return new Set<string>();
    const set = new Set<string>();
    dates.forEach((dateKey) => {
      if (isDateComplete(dateKey)) set.add(dateKey);
    });
    return set;
  }, [mounted, dates, refresh]);

  return (
    <div className="px-4 pt-6 pb-10">
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-white">Календарь</h1>
        <p className="mt-1 text-zinc-400">6 марта – 15 апреля</p>
      </header>

      <div className="mb-4 grid grid-cols-7 gap-1 text-center text-xs text-zinc-500">
        {WEEKDAY_LABELS.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`pad-${i}`} />
        ))}
        {dates.map((dateKey) => {
          const isToday = mounted && dateKey === todayKey;
          const isBirthday = dateKey === BIRTHDAY;
          const isPast = mounted && dateKey < todayKey;
          const complete = completedSet.has(dateKey);
          const d = new Date(dateKey + "T12:00:00");
          const dayNum = d.getDate();

          return (
            <div
              key={dateKey}
              className={cn(
                "flex aspect-square flex-col items-center justify-center rounded-xl text-sm font-medium",
                isToday && "ring-2 ring-green-400 bg-green-400/20 text-green-400 shadow-[0_0_14px_rgba(74,222,128,0.6)]",
                isBirthday && !isToday && !complete && "bg-zinc-800 text-green-400",
                isPast && !complete && "bg-zinc-900/50 text-zinc-600",
                complete && !isToday && "bg-green-400 text-black"
              )}
            >
              <div className="flex items-center justify-center">
                {isBirthday && !complete ? (
                  <Cake className="h-7 w-7 animate-bounce" aria-label="День рождения" />
                ) : isPast && !complete ? (
                  <X className="h-4 w-4 text-zinc-600" strokeWidth={2} />
                ) : complete ? (
                  <Check className="h-5 w-5" strokeWidth={2.5} />
                ) : (
                  <span className="leading-none">{dayNum}</span>
                )}
              </div>

              {!isBirthday && !complete && (
                <div className="mt-1 text-[11px] leading-none text-zinc-500">
                  {(() => {
                    const dow = d.getDay();
                    if ([1, 3, 5].includes(dow)) return "🏋️‍♂️";
                    if ([2, 4, 6].includes(dow)) return "🚶‍♂️";
                    return "";
                  })()}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-zinc-500">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full ring-2 ring-green-400 bg-green-400/30" />
          Сегодня
        </span>
        <span className="flex items-center gap-1.5">
          <Cake className="h-4 w-4 text-green-400" />
          15 апреля
        </span>
        <span className="flex items-center gap-1.5">
          <Check className="h-4 w-4 text-green-400" />
          Все пункты выполнены
        </span>
      </div>
    </div>
  );
}
