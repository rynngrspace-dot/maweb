import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
  padding?: "none" | "sm" | "md" | "lg";
}

export function Card({
  children,
  className = "",
  hoverEffect = true,
  onClick,
  padding = "md",
}: CardProps) {
  const paddingMap = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  return (
    <div
      onClick={onClick}
      className={`rounded-xl transition-all duration-300 relative overflow-hidden ${
        paddingMap[padding]
      } ${
        hoverEffect
          ? "hover:-translate-y-1 group"
          : ""
      } ${className}`}
      style={{
        backgroundColor: "var(--bg-card)",
        boxShadow: "var(--card-shadow)",
      }}
    >
      {children}
    </div>
  );
}
