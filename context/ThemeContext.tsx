"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { ThemeMode } from "@/types";

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  cycleTheme: () => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function applyTheme(newTheme: ThemeMode) {
  const root = document.documentElement;
  root.setAttribute("data-theme", newTheme);
  root.classList.remove("light", "dark");
  root.classList.add(newTheme);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let initialTheme: ThemeMode = "dark";

    try {
      const savedTheme = localStorage.getItem("portfolio-theme") as ThemeMode | null;
      if (savedTheme && ["light", "dark"].includes(savedTheme)) {
        initialTheme = savedTheme;
      }
    } catch {
      // localStorage may fail in private mode
    }

    const frame = window.requestAnimationFrame(() => {
      setThemeState(initialTheme);
      applyTheme(initialTheme);
      setMounted(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    applyTheme(newTheme);
    try {
      localStorage.setItem("portfolio-theme", newTheme);
    } catch {
      // localStorage may fail in private mode
    }
  };

  const cycleTheme = () => {
    const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, cycleTheme, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
