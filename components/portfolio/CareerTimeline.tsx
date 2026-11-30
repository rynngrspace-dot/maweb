import type { CareerTimelineEntry } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Calendar } from "lucide-react";
import { useTranslation } from "@/context/LayoutContext";

export function CareerTimeline({
  entries,
}: {
  entries: CareerTimelineEntry[];
}) {
  const t = useTranslation();

  return (
    <div className="space-y-6 relative before:absolute before:top-8 sm:before:top-6 before:bottom-0 before:left-[20px] before:w-px before:bg-[var(--bg-pill)]">
      {entries.map((entry) => (
        <div key={entry.id} className="relative pl-8 sm:pl-10">
          {/* Timeline node dot without harsh border */}
          <div
            className="absolute left-[20px] sm:left-[20px] top-8 sm:top-6 w-3.5 h-3.5 rounded-full -translate-x-1/2 flex items-center justify-center"
            style={{
              backgroundColor: "var(--accent)",
              boxShadow: "0 0 0 4px var(--bg-primary)",
            }}
          />

          <Card padding="lg" hoverEffect={false}>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
              <div className="order-2 sm:order-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3
                    className="text-lg sm:text-xl font-bold tracking-tight"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {t(entry.title)}
                  </h3>
                  <Badge variant="accent" size="sm">
                    {t(entry.type)}
                  </Badge>
                </div>
                <div
                  className="text-sm font-semibold mt-1"
                  style={{ color: "var(--accent)" }}
                >
                  {t(entry.organization)}
                </div>
              </div>

              {/* Meta: Period & Location */}
              <div
                className="order-1 flex flex-col text-xs space-y-1 sm:order-2 sm:items-end"
                style={{ color: "var(--text-muted)" }}
              >
                <div className="flex items-center gap-1.5 font-mono">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{t(entry.period)}</span>
                </div>
              </div>
            </div>

            {Array.isArray(entry.description) ? (
              <ul
                className="list-disc space-y-1 pl-5 text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {entry.description.map((point) => (
                  <li key={point}>{t(point)}</li>
                ))}
              </ul>
            ) : (
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {t(entry.description)}
              </p>
            )}
          </Card>
        </div>
      ))}
    </div>
  );
}
