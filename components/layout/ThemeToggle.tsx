"use client";

import { useTheme } from "@/context/ThemeContext";
import { useTranslation } from "@/context/LayoutContext";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme, mounted } = useTheme();
  const t = useTranslation();

  if (!mounted) {
    return (
      <div className="h-10 w-10 rounded-xl" aria-hidden="true" />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2.5 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
      style={{
        backgroundColor: "var(--bg-pill)",
        color: "var(--text-primary)",
      }}
      title={t(theme === "dark" ? "Switch to light mode" : "Switch to dark mode")}
      aria-label={t(theme === "dark" ? "Switch to light mode" : "Switch to dark mode")}
    >
      {theme === "dark" ? (
        <Sun className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );
}
