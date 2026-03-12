"use client";

import { motion } from "framer-motion";

const days = ["L", "M", "X", "J", "V", "S", "D"];

export function WeeklyCalendar({ completed }: { completed: boolean[] }) {
  const safe = days.map((d, i) => ({
    label: d,
    done: completed[i] ?? false
  }));

  return (
    <section className="glass-panel p-4 space-y-3" id="progress">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Esta semana</p>
          <h2 className="text-sm font-semibold text-navy dark:text-slate-50">Resumen semanal</h2>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          Marca días al completar tus hábitos
        </p>
      </div>

      <div className="grid grid-cols-7 gap-1.5 text-center">
        {safe.map((day, idx) => (
          <motion.div
            key={day.label + idx}
            animate={{
              scale: day.done ? 1.02 : 1,
              y: day.done ? -2 : 0
            }}
            className={`rounded-2xl py-2 text-xs font-medium cursor-default
            ${
              day.done
                ? "bg-pinkAccent/20 text-pinkAccent shadow-soft-inner"
                : "bg-slate-100/80 dark:bg-slate-900/70 text-slate-500"
            }`}
          >
            {day.label}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

