import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Habit Garden – Calm Habit Tracker",
  description: "Grow your habits like a garden with a calm productivity dashboard."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen text-sm md:text-base">
        {children}
      </body>
    </html>
  );
}

