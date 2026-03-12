"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export type Habit = {
  id: string;
  name: string;
  icon: string;
  color: string;
  streak: number;
  completedToday: boolean;
};

export function HabitCard({
  habit,
  onToggle
}: {
  habit: Habit;
  onToggle: (id: string) => void;
}) {
  const [sparkles, setSparkles] = useState<number[]>([]);

  const handleToggle = () => {
    onToggle(habit.id);
    if (!habit.completedToday) {
      const ids = Array.from({ length: 6 }, (_, i) => i);
      setSparkles(ids);
      setTimeout(() => setSparkles([]), 450);
    }
  };

  return (
    <motion.article
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="relative glass-panel p-4 flex flex-col gap-3 overflow-hidden"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="h-9 w-9 rounded-2xl flex items-center justify-center text-lg"
            style={{ backgroundColor: habit.color }}
          >
            {habit.icon}
          </div>
          <div>
            <p className="text-sm font-semibold text-navy dark:text-slate-50">{habit.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Racha: <span className="font-semibold">{habit.streak} días 🔥</span>
            </p>
          </div>
        </div>

        <button
          onClick={handleToggle}
          className={`relative inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border transition
          ${
            habit.completedToday
              ? "bg-pinkAccent text-white border-pinkAccent shadow-soft"
              : "bg-white/70 dark:bg-slate-900/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
          }`}
        >
          <span className="mr-1.5 text-base">{habit.completedToday ? "✨" : "○"}</span>
          {habit.completedToday ? "Hecho" : "Marcar hecho"}
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>Hoy</span>
          <span>{habit.completedToday ? "Completado" : "Te está esperando"}</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-200/70 dark:bg-slate-800 overflow-hidden">
          <motion.div
            initial={false}
            animate={{ width: habit.completedToday ? "100%" : "18%" }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="h-full rounded-full bg-gradient-to-r from-pinkAccent to-lavender"
          />
        </div>
      </div>

      <AnimatePresence>
        {sparkles.map((id) => (
          <motion.span
            key={id}
            className="sparkle bg-white/90"
            initial={{
              opacity: 0,
              scale: 0,
              x: 16 + Math.random() * 40,
              y: 10 + Math.random() * 30
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              x: "+=" + (Math.random() * 20 - 10),
              y: "-=" + (10 + Math.random() * 20)
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{ width: 4, height: 4 }}
          />
        ))}
      </AnimatePresence>
    </motion.article>
  );
}

