import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  external,
  icon,
  iconRight,
  className = "",
  ...props
}: ButtonProps) {
  const sizeClasses = {
    sm: "px-3.5 py-1.5 text-xs rounded-xl gap-1.5",
    md: "px-4.5 py-2.5 text-sm rounded-xl gap-2",
    lg: "px-6 py-3.5 text-base rounded-2xl gap-2.5",
  }[size];

  const baseClasses = `inline-flex items-center justify-center font-semibold transition-all duration-200 cursor-pointer select-none active:scale-95 disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed ${sizeClasses} ${className}`;

  let style: React.CSSProperties = {};

  if (variant === "primary") {
    style = {
      backgroundColor: "var(--accent)",
      color: "var(--accent-foreground)",
      boxShadow: "none",
    };
  } else if (variant === "secondary") {
    style = {
      backgroundColor: "var(--accent-subtle)",
      color: "var(--text-primary)",
    };
  } else if (variant === "outline") {
    style = {
      backgroundColor: "var(--accent-subtle)",
      color: "var(--text-primary)",
    };
  } else if (variant === "ghost") {
    style = {
      backgroundColor: "transparent",
      color: "var(--text-secondary)",
    };
  }

  const content = (
    <>
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {iconRight && <span className="shrink-0">{iconRight}</span>}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClasses}
          style={style}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={baseClasses} style={style}>
        {content}
      </Link>
    );
  }

  return (
    <button className={baseClasses} style={style} {...props}>
      {content}
    </button>
  );
}
