"use client";

import { motion } from "framer-motion";

export function StatsCards({
  weeklyCompletion,
  longestStreak,
  activeHabits
}: {
  weeklyCompletion: number;
  longestStreak: number;
  activeHabits: number;
}) {
  const cards = [
    {
      label: "Completado semanal",
      value: `${weeklyCompletion}%`,
      sub: "Últimos 7 días",
      accent: "from-pinkAccent to-lavender"
    },
    {
      label: "Racha más larga",
      value: `${longestStreak} días`,
      sub: "Campeona del jardín",
      accent: "from-emerald-400 to-lime-300"
    },
    {
      label: "Hábitos activos",
      value: activeHabits,
      sub: "Plantados en tu jardín",
      accent: "from-sky-400 to-indigo-300"
    }
  ];

  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
      {cards.map((card) => (
        <motion.div
          key={card.label}
          whileHover={{ y: -3, scale: 1.01 }}
          className="glass-panel px-4 py-3 flex flex-col justify-between gap-1"
        >
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{card.label}</p>
          <p className="text-lg font-semibold text-navy dark:text-slate-50">{card.value}</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{card.sub}</p>
          <div className={`mt-2 h-1.5 w-16 rounded-full bg-gradient-to-r ${card.accent}`} />
        </motion.div>
      ))}
    </section>
  );
}

