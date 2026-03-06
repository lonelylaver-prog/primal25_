"use client";

import { SpineTip } from "./components/SpineTip";
import { Countdown } from "./components/Countdown";
import { VitalChecklist } from "./components/VitalChecklist";
import { JourneyProgress } from "./components/JourneyProgress";

function formatDateRu(date: Date) {
  return date.toLocaleDateString("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function DashboardPage() {
  const today = formatDateRu(new Date());

  return (
    <div className="px-4 pt-6 pb-10">
      <header className="mb-6">
        <p className="text-sm font-medium uppercase tracking-wider text-zinc-400">{today}</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
          PRIMAL <span className="text-green-400">25</span>
        </h1>
      </header>

      <div className="space-y-6">
        <Countdown />
        <JourneyProgress />
        <VitalChecklist />
        <SpineTip />
      </div>
    </div>
  );
}
