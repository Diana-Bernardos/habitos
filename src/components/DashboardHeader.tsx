"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const greetings = ["Buenos días", "Buenas tardes", "Buenas noches"];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return greetings[0];
  if (hour < 19) return greetings[1];
  return greetings[2];
}

export function DashboardHeader({
  completedToday,
  totalHabits
}: {
  completedToday: number;
  totalHabits: number;
}) {
  const [greeting, setGreeting] = useState(getGreeting);

  useEffect(() => {
    const id = setInterval(() => setGreeting(getGreeting()), 1000 * 60 * 10);
    return () => clearInterval(id);
  }, []);

  const percentage = totalHabits === 0 ? 0 : Math.round((completedToday / totalHabits) * 100);

  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Hoy</p>
        <h1 className="text-2xl md:text-3xl font-semibold text-navy dark:text-slate-50">
          {greeting}, <span className="text-pinkAccent">Diana</span> 🌱
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Has completado{" "}
          <span className="font-semibold text-pinkAccent">{completedToday} hábitos</span> de un total
          de <span className="font-semibold">{totalHabits}</span> hoy.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel flex items-center gap-4 px-4 py-3 md:px-5 md:py-3"
      >
        <div className="relative h-12 w-12">
          <svg viewBox="0 0 36 36" className="h-12 w-12 -rotate-90">
            <path
              className="text-slate-200 dark:text-slate-800"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              d="M18 2a16 16 0 1 1 0 32 16 16 0 1 1 0-32"
            />
            <motion.path
              className="text-pinkAccent"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="100"
              strokeDashoffset={100 - percentage}
              d="M18 2a16 16 0 1 1 0 32 16 16 0 1 1 0-32"
              transition={{ type: "spring", stiffness: 140, damping: 20 }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-semibold text-navy dark:text-slate-50">{percentage}%</span>
          </div>
        </div>
        <div className="text-xs">
          <p className="font-semibold text-navy dark:text-slate-50">Progreso de hoy</p>
          <p className="text-slate-500 dark:text-slate-400">
            Sigue así, a tu jardín le encanta la constancia.
          </p>
        </div>
      </motion.div>
    </header>
  );
}

