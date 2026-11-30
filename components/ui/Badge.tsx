import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "accent" | "subtle" | "outline" | "status";
  size?: "sm" | "md";
  className?: string;
  icon?: React.ReactNode;
}

export function Badge({
  children,
  variant = "subtle",
  size = "md",
  className = "",
  icon,
}: BadgeProps) {
  const sizeClasses = size === "sm" ? "text-[11px] px-2.5 py-0.5" : "text-xs px-3 py-1";

  if (variant === "accent") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium rounded-full transition-colors ${sizeClasses} ${className}`}
        style={{
          backgroundColor: "var(--badge-bg)",
          color: "var(--badge-text)",
        }}
      >
        {icon}
        {children}
      </span>
    );
  }

  if (variant === "status") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium rounded-full transition-colors ${sizeClasses} ${className}`}
        style={{
          backgroundColor: "var(--bg-pill)",
          color: "var(--text-secondary)",
        }}
      >
        <span
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ backgroundColor: "var(--status-dot)" }}
        />
        {children}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full transition-colors ${sizeClasses} ${className}`}
      style={{
        backgroundColor: "var(--bg-pill)",
        color: "var(--text-secondary)",
      }}
    >
      {icon}
      {children}
    </span>
  );
}
