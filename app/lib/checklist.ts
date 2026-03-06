export type DayType = "training" | "recovery" | "rest";

const WEEKDAY_DAY_TYPE: Record<number, DayType> = {
  0: "rest",
  1: "training",
  2: "recovery",
  3: "training",
  4: "recovery",
  5: "training",
  6: "recovery",
};

export interface ChecklistItem {
  id: string;
  label: string;
}

export const CHECKLIST_BY_DAY_TYPE: Record<DayType, ChecklistItem[]> = {
  training: [
    { id: "t1", label: "Силовая тренировка" },
    { id: "t2", label: "Разминка и МФР" },
    { id: "t3", label: "Белковый прием пищи" },
    { id: "t4", label: "Вода 2.5л" },
  ],
  recovery: [
    { id: "r1", label: "Ходьба или Йога" },
    { id: "r2", label: "Без сахара" },
    { id: "r3", label: "Сон 8ч" },
    { id: "r4", label: "Растяжка" },
  ],
  rest: [
    { id: "s1", label: "Отдых" },
  ],
};

export function getDayType(date: Date): DayType {
  return WEEKDAY_DAY_TYPE[date.getDay()];
}

export function getChecklistItemsForDate(date: Date): ChecklistItem[] {
  return CHECKLIST_BY_DAY_TYPE[getDayType(date)];
}
