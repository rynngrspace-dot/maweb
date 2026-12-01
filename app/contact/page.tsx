"use client";

import React, { useState } from "react";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { ChevronDown, Mail, HelpCircle } from "lucide-react";
import { useTranslation } from "@/context/LayoutContext";

export default function ContactPage() {
  const t = useTranslation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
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

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={faq.q} className="py-2">
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq((current) => (current === idx ? null : idx))
                  }
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  aria-expanded={openFaq === idx}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span
                    className="text-sm font-normal tracking-tight"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {t(faq.q)}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      openFaq === idx ? "rotate-180" : ""
                    }`}
                    style={{ color: "var(--text-muted)" }}
                    aria-hidden="true"
                  />
                </button>
                {openFaq === idx && (
                  <p
                    id={`faq-answer-${idx}`}
                    className="mt-3 text-xs sm:text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {t(faq.a)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
