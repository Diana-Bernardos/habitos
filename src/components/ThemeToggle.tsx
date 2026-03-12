"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", next);
    }
  };

  return (
    <button
      onClick={toggle}
      className="relative inline-flex items-center gap-1 rounded-full border border-slate-200/70 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 px-3 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-200"
    >
      <motion.span
        layout
        className="absolute inset-0 m-0.5 rounded-full bg-slate-900 text-slate-50"
        initial={false}
        animate={{ x: dark ? 0 : 0 }}
        style={{ width: "50%" }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
      />
      <span className={`relative z-10 flex-1 text-center ${dark ? "text-slate-50" : ""}`}>🌙</span>
      <span className={`relative z-10 flex-1 text-center ${!dark ? "text-slate-900" : ""}`}>☀️</span>
    </button>
  );
}

