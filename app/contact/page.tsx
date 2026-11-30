"use client";

import React from "react";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Mail, MessageSquare, HelpCircle } from "lucide-react";
import { useTranslation } from "@/context/LayoutContext";

export default function ContactPage() {
  const t = useTranslation();
  const faqs = [
    {
      q: "What types of engagements are you open to?",
      a: "I am open to freelance web development projects and web developer opportunities.",
    },
    {
      q: "What is your typical project timeline?",
      a: "Project timelines depend on the scope and requirements. We can agree on a schedule before work begins.",
    },
    {
      q: "Where are you based and what timezones do you work with?",
      a: "I am based in Indonesia and available to collaborate online.",
    },
    {
      q: "How soon can we kick off?",
      a: "I am open to discussing new freelance projects and opportunities. Send me a note with a little information about what you need.",
    },
  ];

  return (
    <div className="space-y-12">
      <SectionHeader
        badge={t("Get in Touch")}
        badgeIcon={<Mail className="w-3 h-3" />}
        title={t("Contact & Inquiries")}
        description={t("Whether you have an upcoming project, a challenging architectural problem, or an exciting opportunity, I would love to connect.")}
      />

      {/* Main Interactive Contact Form & Direct Info */}
      <ContactForm />

      {/* Frequently Asked Questions */}
      <section className="space-y-6 pt-4">
        <div className="flex items-center gap-2">
          <Badge variant="subtle" size="sm" icon={<HelpCircle className="w-3 h-3" />}>
            {t("Common Questions")}
          </Badge>
          <span
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            {t("FAQ")}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((faq, idx) => (
            <Card key={idx} padding="md" hoverEffect={false}>
              <div className="space-y-2">
                <h4
                  className="text-sm font-bold tracking-tight"
                  style={{ color: "var(--text-primary)" }}
                >
                  {t(faq.q)}
                </h4>
                <p
                  className="text-xs sm:text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {t(faq.a)}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
