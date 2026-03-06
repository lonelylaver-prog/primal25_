"use client";

import { useMemo } from "react";

const START = new Date("2026-03-06T00:00:00");
const END = new Date("2026-04-15T00:00:00");

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

export function JourneyProgress() {
  const { percent, label } = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const total = END.getTime() - START.getTime();
    const done = today.getTime() - START.getTime();
    const p = total > 0 ? clamp01(done / total) : 0;
    const percent = Math.round(p * 100);
    return { percent, label: `Путь до 15 апреля: ${percent}%` };
  }, []);

  return (
    <div className="space-y-2">
      <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-800">
        <div
          className="h-full rounded-full bg-green-400 shadow-[0_0_14px_rgba(74,222,128,0.6)] transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="text-center text-xs text-zinc-500">{label}</p>
    </div>
  );
}

