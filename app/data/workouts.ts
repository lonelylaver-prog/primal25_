export interface Exercise {
  id: string;
  title: string;
  setsReps: string;
  weight: string;
  techTip: string;
}

export interface WorkoutPlan {
  id: "A" | "B";
  name: string;
  exercises: Exercise[];
}

export const WARMUP_STEPS = [
  "МФР ролл",
  "Суставная гимнастика",
  "5 мин ходьбы",
] as const;

export const WORKOUT_A: WorkoutPlan = {
  id: "A",
  name: "Тренировка А",
  exercises: [
    {
      id: "a1",
      title: "Жим гантелей (30°)",
      setsReps: "4×10–12",
      weight: "20 кг",
      techTip: "Спина прижата к скамье, локти под углом.",
    },
    {
      id: "a2",
      title: "Подтягивания",
      setsReps: "4×Max",
      weight: "Свой вес",
      techTip: "Полное разгибание внизу, подбородок над перекладиной.",
    },
    {
      id: "a3",
      title: "Жим ногами",
      setsReps: "4×15",
      weight: "80–100 кг",
      techTip: "Спина прижата! Не отрывай поясницу от спинки.",
    },
    {
      id: "a4",
      title: "Тяга гантели к поясу",
      setsReps: "3×12",
      weight: "25 кг",
      techTip: "Корпус стабилен, тяни к поясу, не к груди.",
    },
    {
      id: "a5",
      title: "Махи в стороны",
      setsReps: "3×15",
      weight: "7 кг",
      techTip: "Чуть согни локти, поднимай до параллели с полом.",
    },
    {
      id: "a6",
      title: "Мертвый жук (пресс)",
      setsReps: "3×15",
      weight: "—",
      techTip: "Поясница прижата к полу, движения медленные.",
    },
  ],
};

export const WORKOUT_B: WorkoutPlan = {
  id: "B",
  name: "Тренировка Б",
  exercises: [
    {
      id: "b1",
      title: "Отжимания на брусьях",
      setsReps: "4×12–15",
      weight: "Свой вес",
      techTip: "Корпус слегка наклонён вперёд, не уходи в плечи.",
    },
    {
      id: "b2",
      title: "Тяга верхнего блока",
      setsReps: "4×12",
      weight: "50 кг",
      techTip: "Тяни к груди, своди лопатки внизу.",
    },
    {
      id: "b3",
      title: "Выпады назад",
      setsReps: "3×12",
      weight: "10 кг (гантели)",
      techTip: "Колено задней ноги к полу, корпус вертикально.",
    },
    {
      id: "b4",
      title: "Тяга блока к животу",
      setsReps: "3×15",
      weight: "40 кг",
      techTip: "Локти вдоль корпуса, сведение лопаток в конце.",
    },
    {
      id: "b5",
      title: "Face Pulls",
      setsReps: "3×20",
      weight: "20 кг",
      techTip: "Тяни к лицу, разводи руки в стороны в конце.",
    },
    {
      id: "b6",
      title: "Скручивания на полу",
      setsReps: "3×25",
      weight: "—",
      techTip: "Нижняя часть спины на полу, выдох на подъёме.",
    },
  ],
};

export const WORKOUTS: WorkoutPlan[] = [WORKOUT_A, WORKOUT_B];
