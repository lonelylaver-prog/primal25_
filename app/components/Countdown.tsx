"use client";

import { useMemo } from "react";

const BIRTHDAY = new Date("2026-04-15T00:00:00");

function daysLabel(days: number): string {
  if (days === 1) return "день";
  if (days >= 2 && days <= 4) return "дня";
  return "дней";
}

export function Countdown() {
  const days = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = new Date(BIRTHDAY.getFullYear(), BIRTHDAY.getMonth(), BIRTHDAY.getDate());
    const diff = target.getTime() - today.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }, []);

  return (
    <div className="flex items-center justify-center rounded-2xl border border-green-400/30 bg-zinc-900 px-6 py-6">
      <span className="text-[2.7rem] font-bold tabular-nums tracking-wide text-green-400 leading-none">
        {days > 0 ? `${days} ${daysLabel(days)}` : "День рождения!"}
      </span>
    </div>
  );
}
