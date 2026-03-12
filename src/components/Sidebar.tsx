"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Panel", href: "/dashboard", icon: "🏠" },
  { label: "Mis hábitos", href: "/dashboard#habits", icon: "✅" },
  { label: "Progreso", href: "/dashboard#progress", icon: "📊" },
  { label: "Jardín", href: "/dashboard#garden", icon: "🌿" },
  { label: "Ajustes", href: "/dashboard#settings", icon: "⚙️" }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 xl:w-72 glass-panel h-full p-5 gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-pinkAccent to-lavender flex items-center justify-center text-xl">
            🌱
          </div>
          <div>
            <p className="text-sm font-semibold text-navy dark:text-slate-50">Habit Garden</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Cultiva mejores días</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const active = pathname.startsWith("/dashboard") && item.href.includes("/dashboard");
          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative block rounded-2xl px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 overflow-hidden"
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-2xl bg-pinkAccent/15 border border-pinkAccent/30"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex items-center justify-between rounded-2xl bg-slate-900/90 text-slate-100 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-pinkAccent to-lavender flex items-center justify-center text-sm font-semibold">
            DB
          </div>
          <div className="text-xs">
            <p className="font-medium">Diana</p>
            <p className="text-slate-300">Modo racha tranquila</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function MobileSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  if (!open) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-40 lg:hidden"
    >
      <button
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        aria-label="Cerrar menú"
      />
      <motion.aside
        initial={{ x: -260 }}
        animate={{ x: 0 }}
        exit={{ x: -260 }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
        className="relative z-10 h-full w-72 max-w-full glass-panel p-5 flex flex-col gap-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-pinkAccent to-lavender flex items-center justify-center text-xl">
              🌱
            </div>
            <div>
              <p className="text-sm font-semibold text-navy dark:text-slate-50">Habit Garden</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Tu jardín diario</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const active = pathname.startsWith("/dashboard") && item.href.includes("/dashboard");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="relative block rounded-2xl px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 overflow-hidden"
              >
                {active && (
                  <motion.span
                    layoutId="sidebar-active-mobile"
                    className="absolute inset-0 rounded-2xl bg-pinkAccent/15 border border-pinkAccent/30"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto flex items-center justify-between rounded-2xl bg-slate-900/90 text-slate-100 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-pinkAccent to-lavender flex items-center justify-center text-sm font-semibold">
              DB
            </div>
            <div className="text-xs">
              <p className="font-medium">Diana</p>
              <p className="text-slate-300">Cuidando tu jardín</p>
            </div>
          </div>
        </div>
      </motion.aside>
    </motion.div>
  );
}

