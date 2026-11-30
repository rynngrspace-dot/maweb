"use client";

import React, { createContext, useContext, useState } from "react";
import { translateText } from "@/data/translations";

interface LayoutContextType {
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  language: "IDN" | "ENG";
  setLanguage: (language: "IDN" | "ENG") => void;
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [language, setLanguageState] = useState<"IDN" | "ENG">("ENG");

  React.useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        setSidebarCollapsed(localStorage.getItem("portfolio-sidebar-collapsed") === "true");
        setLanguageState(localStorage.getItem("portfolio-language") === "IDN" ? "IDN" : "ENG");
      } catch (error) {
        console.error("Unable to load saved layout preferences.", error);
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  React.useEffect(() => {
    document.documentElement.lang = language === "IDN" ? "id" : "en";
  }, [language]);

  const toggleSidebar = () => {
    const nextCollapsed = !sidebarCollapsed;
    setSidebarCollapsed(nextCollapsed);
    try {
      localStorage.setItem("portfolio-sidebar-collapsed", String(nextCollapsed));
    } catch (error) {
      console.error("Unable to save sidebar preference.", error);
    }
  };

  const setLanguage = (nextLanguage: "IDN" | "ENG") => {
    setLanguageState(nextLanguage);
    try {
      localStorage.setItem("portfolio-language", nextLanguage);
    } catch (error) {
      console.error("Unable to save language preference.", error);
    }
  };

  return (
    <LayoutContext.Provider
      value={{
        sidebarCollapsed,
        toggleSidebar,
        language,
        setLanguage,
      }}
    >
      {children}
    </LayoutContext.Provider>
  );
}

export function useLayout() {
  const context = useContext(LayoutContext);
  if (!context) {
    throw new Error("useLayout must be used within a LayoutProvider");
  }
  return context;
}

export function useTranslation() {
  const { language } = useLayout();
  return (text: string) => translateText(text, language);
}
