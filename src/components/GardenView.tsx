"use client";

import { motion } from "framer-motion";
import type { Habit } from "./HabitCard";

function getPlantStage(streak: number) {
  if (streak >= 30) return { label: "Árbol", emoji: "🌳" };
  if (streak >= 7) return { label: "Planta", emoji: "🌿" };
  if (streak >= 3) return { label: "Brote", emoji: "🌱" };
  return { label: "Semilla", emoji: "💧" };
}

export function GardenView({ habits }: { habits: Habit[] }) {
  return (
    <section id="garden" className="glass-panel p-4 md:p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Jardín</p>
          <h2 className="text-sm md:text-base font-semibold text-navy dark:text-slate-50">
            Tu jardín de hábitos
          </h2>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          3 días → brote · 7 días → planta · 30 días → árbol
        </p>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {habits.map((habit) => {
          const stage = getPlantStage(habit.streak);
          return (
            <motion.div
              key={habit.id}
              layout
              className="relative rounded-2xl border border-white/70 dark:border-slate-700 bg-white/70 dark:bg-slate-900/80 px-2.5 py-3 flex flex-col items-center justify-between text-center shadow-soft-inner"
            >
              <motion.div
                animate={{
                  y: habit.completedToday ? [-2, 2, -2] : 0,
                  scale: habit.completedToday ? [1, 1.04, 1] : 1
                }}
                transition={{
                  duration: 0.8,
                  repeat: habit.completedToday ? Infinity : 0,
                  repeatType: "reverse"
                }}
                className="text-2xl"
              >
                {stage.emoji}
              </motion.div>
              <p className="mt-1 text-[11px] font-medium text-navy dark:text-slate-50 truncate max-w-full">
                {habit.name}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                {habit.streak} días · {stage.label}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

