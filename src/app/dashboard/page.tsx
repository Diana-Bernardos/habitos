"use client";

import { useMemo, useState } from "react";
import { Sidebar, MobileSidebar } from "@/components/Sidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { HabitCard, type Habit } from "@/components/HabitCard";
import { GardenView } from "@/components/GardenView";
import { StatsCards } from "@/components/StatsCards";
import { WeeklyCalendar } from "@/components/WeeklyCalendar";
import { ThemeToggle } from "@/components/ThemeToggle";

const initialHabits: Habit[] = [
  {
    id: "1",
    name: "Escribir diario por la mañana",
    icon: "📓",
    color: "#D6D7F1",
    streak: 7,
    completedToday: true
  },
  {
    id: "2",
    name: "Mover el cuerpo 10 min",
    icon: "🏃‍♀️",
    color: "#FFE5F1",
    streak: 3,
    completedToday: false
  },
  {
    id: "3",
    name: "Respiración consciente",
    icon: "🌬️",
    color: "#E0F2FE",
    streak: 30,
    completedToday: true
  },
  {
    id: "4",
    name: "Noche sin pantallas",
    icon: "📵",
    color: "#DCFCE7",
    streak: 2,
    completedToday: false
  }
];

export default function DashboardPage() {
  const [habits, setHabits] = useState<Habit[]>(initialHabits);
  const [mobileOpen, setMobileOpen] = useState(false);

  const completedToday = habits.filter((h) => h.completedToday).length;
  const totalHabits = habits.length;

  const weeklyCompletion = 82;
  const longestStreak = useMemo(() => Math.max(...habits.map((h) => h.streak)), [habits]);

  const weeklyDays = useMemo(
    () => [true, true, true, true, completedToday >= 2, completedToday >= 3, completedToday >= 4],
    [completedToday]
  );

  const handleToggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id
          ? {
              ...habit,
              completedToday: !habit.completedToday,
              streak: habit.completedToday ? habit.streak : habit.streak + 1
            }
          : habit
      )
    );
  };

  return (
    <main className="min-h-screen flex gap-4 md:gap-6 px-3 md:px-6 py-4 md:py-6 relative">
      <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <Sidebar />

      <section className="flex-1 flex flex-col gap-4 md:gap-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/80 dark:bg-slate-900/80 border border-slate-200/70 dark:border-slate-700 text-slate-700 dark:text-slate-100"
              aria-label="Abrir menú"
              onClick={() => setMobileOpen(true)}
            >
              ☰
            </button>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Un espacio en calma para seguir tus hábitos y ver cómo crecen.
            </p>
          </div>
          <ThemeToggle />
        </div>

        <div className="glass-panel p-4 md:p-5 space-y-5">
          <DashboardHeader completedToday={completedToday} totalHabits={totalHabits} />
          <StatsCards
            weeklyCompletion={weeklyCompletion}
            longestStreak={longestStreak}
            activeHabits={totalHabits}
          />
        </div>

        <div id="habits" className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)] gap-4">
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Hábitos</p>
                <h2 className="text-sm md:text-base font-semibold text-navy dark:text-slate-50">
                  Hábitos de hoy
                </h2>
              </div>
              <button className="text-xs rounded-full px-3 py-1 bg-white/80 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-700 text-slate-700 dark:text-slate-100">
                + Añadir hábito
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              {habits.map((habit) => (
                <HabitCard key={habit.id} habit={habit} onToggle={handleToggleHabit} />
              ))}
            </div>
          </section>

          <div className="flex flex-col gap-4">
            <WeeklyCalendar completed={weeklyDays} />
            <GardenView habits={habits} />
          </div>
        </div>
      </section>

      <button
        type="button"
        onClick={() => {
          const el = document.getElementById("habits");
          el?.scrollIntoView({ behavior: "smooth" });
        }}
        className="lg:hidden fixed bottom-6 right-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-pinkAccent text-white shadow-soft hover:shadow-lg"
        aria-label="Ir a tus hábitos"
      >
        +
      </button>
    </main>
  );
}

