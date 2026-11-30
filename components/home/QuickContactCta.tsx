import React from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Mail, ArrowRight, Sparkles } from "lucide-react";
import { useTranslation } from "@/context/LayoutContext";

export function QuickContactCta() {
  const t = useTranslation();

  return (
    <div className="pt-6 pb-4">
      <Card
        padding="lg"
        className="relative overflow-hidden text-center sm:text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
      >
        <div className="space-y-2 max-w-xl">
          <Badge variant="accent" size="sm" icon={<Sparkles className="w-3 h-3" />}>
            {t("Ready to Collaborate?")}
          </Badge>
          <h2
            className="text-2xl font-bold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            {t("Have a project in mind or looking for a web developer?")}
          </h2>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {t("I am available for freelance web development projects and new opportunities. Let's discuss what you need.")}
          </p>
        </div>

        <div className="shrink-0 flex flex-col sm:flex-row gap-3">
          <Button
            href="/contact"
            size="md"
            variant="primary"
            iconRight={<ArrowRight className="w-4 h-4" />}
          >
            {t("Let's Connect")}
          </Button>
          <Button
            href="/experience"
            size="md"
            variant="secondary"
          >
            {t("Experience")}
          </Button>
        </div>
      </Card>
    </div>
  );
}
