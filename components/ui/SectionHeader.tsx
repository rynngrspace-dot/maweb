import React from "react";
import { Badge } from "./Badge";

interface SectionHeaderProps {
  badge?: string;
  badgeIcon?: React.ReactNode;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
  action?: React.ReactNode;
}

export function SectionHeader({
  badge,
  badgeIcon,
  title,
  description,
  centered = false,
  className = "",
  action,
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 ${
        centered ? "text-center items-center" : ""
      } ${className}`}
    >
      <div className="space-y-2 max-w-2xl">
        {badge && (
          <div>
            <Badge variant="accent" icon={badgeIcon}>
              {badge}
            </Badge>
          </div>
        )}
        <h1
          className="text-2xl sm:text-3xl lg:text-3xl 2xl:text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-primary)" }}
        >
          {title}
        </h1>
        {description && (
          <p
            className="text-sm sm:text-base lg:text-sm 2xl:text-base leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
