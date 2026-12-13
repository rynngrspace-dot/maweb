"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Send, LoaderCircle, CheckCircle2, Copy, Check, Globe } from "lucide-react";
import { useTranslation } from "@/context/LayoutContext";

export function ContactForm() {
  const t = useTranslation();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    service: "Full Stack Development",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${PERSONAL_INFO.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formState.name,
            email: formState.email,
            service: formState.service,
            message: formState.message,
            _subject: `Portfolio message from ${formState.name}`,
            _template: "table",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to send message.");
      }

      const result = await response.json().catch(() => null);
      if (result && result.success === false) {
        throw new Error("Unable to send message.");
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        t("Unable to send your message. Please try again or use the direct email.")
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    setCopyError("");
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(t("Unable to copy the email address."));
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      {/* Direct Contact info card */}
      <div className="lg:col-span-2 space-y-6">
        <Card padding="lg" hoverEffect={false}>
          <div className="space-y-5">
            <div>
              <Badge variant="status" size="sm">
                {t(PERSONAL_INFO.status)}
              </Badge>
              <h3
                className="text-xl font-bold tracking-tight mt-2"
                style={{ color: "var(--text-primary)" }}
              >
                {t("Let's build something exceptional together")}
              </h3>
              <p
                className="text-xs sm:text-sm mt-1.5 leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {t("Whether you need a website, have a freelance project, or want to discuss a web developer opportunity, I would be glad to hear from you.")}
              </p>
            </div>

            {/* Direct Email Card without borders */}
            <div
              className="p-4 rounded-2xl space-y-2"
              style={{
                backgroundColor: "var(--bg-pill)",
              }}
            >
              <div
                className="text-[11px] uppercase font-semibold tracking-wider opacity-60"
                style={{ color: "var(--text-muted)" }}
              >
                {t("Direct Email")}
              </div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-xs font-mono truncate select-all"
                  style={{ color: "var(--text-primary)" }}
                >
                  {PERSONAL_INFO.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-xl text-xs flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  style={{
                    backgroundColor: "var(--bg-card)",
                    color: "var(--text-primary)",
                  }}
                  title={t("Copy email to clipboard")}
                  aria-label={t("Copy email to clipboard")}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-[10px] text-emerald-500 font-medium">{t("Copied")}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 opacity-70" />
                      <span className="text-[10px] opacity-70">{t("Copy")}</span>
                    </>
                  )}
                </button>
                {copyError && (
                  <p
                    className="text-[11px] leading-relaxed"
                    style={{ color: "#ef4444" }}
                    role="alert"
                  >
                    {copyError}
                  </p>
                )}
              </div>
            </div>

            {/* Quick stats pills */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-2.5 text-xs">
                <Globe className="w-4 h-4 shrink-0 text-emerald-400" />
                <span style={{ color: "var(--text-secondary)" }}>
                  {t("Location:")} <strong style={{ color: "var(--text-primary)" }}>{t(PERSONAL_INFO.location)}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                <span style={{ color: "var(--text-secondary)" }}>
                  {t("Current Availability:")} <strong style={{ color: "var(--text-primary)" }}>{t(PERSONAL_INFO.status)}</strong>
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Interactive Form */}
      <div className="lg:col-span-3">
        <Card padding="lg" hoverEffect={false}>
          {submitted ? (
            <div className="py-12 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
              <div
                className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center text-emerald-500"
                style={{ backgroundColor: "var(--bg-pill)" }}
              >
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3
                  className="text-xl font-bold tracking-tight"
                  style={{ color: "var(--text-primary)" }}
                >
                  {t("Message Received!")}
                </h3>
                <p
                  className="text-sm max-w-sm mx-auto"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {t("Thank you for reaching out,")} {formState.name || t("friend")}. {t("I will review your note and respond back at")}{" "}
                  <span className="font-mono text-xs">{formState.email}</span> {t("shortly.")}
                </p>
              </div>
              <div className="pt-4">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({
                      name: "",
                      email: "",
                      service: "Full Stack Development",
                      message: "",
                    });
                  }}
                >
                  {t("Send Another Message")}
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold tracking-wide"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {t("Your Name *")}
                  </label>
                  <input
                    id="name"
                    required
                    type="text"
                    placeholder={t("Your name")}
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl text-sm border-none focus:outline-none focus:ring-2 transition-all"
                    style={{
                      backgroundColor: "var(--bg-pill)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold tracking-wide"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {t("Email Address *")}
                  </label>
                  <input
                    id="email"
                    required
                    type="email"
                    placeholder="email@example.com"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl text-sm border-none focus:outline-none focus:ring-2 transition-all"
                    style={{
                      backgroundColor: "var(--bg-pill)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
              </div>

              {/* Service Interest */}
              <div className="space-y-1.5">
                <label
                  htmlFor="service"
                  className="block text-xs font-semibold tracking-wide"
                  style={{ color: "var(--text-primary)" }}
                >
                  {t("Project / Discussion Focus")}
                </label>
                <select
                  id="service"
                  value={formState.service}
                  onChange={(e) =>
                    setFormState({ ...formState, service: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl text-sm border-none focus:outline-none focus:ring-2 transition-all cursor-pointer"
                  style={{
                    backgroundColor: "var(--bg-pill)",
                    color: "var(--text-primary)",
                  }}
                >
                  <option value="Full Stack Development">{t("Full Stack Product Engineering")}</option>
                  <option value="Design Systems Architecture">{t("Design Systems & UI Engineering")}</option>
                  <option value="Performance & Micro-frontends">{t("Performance & Web Architecture")}</option>
                  <option value="Full-Time Staff Role">{t("Full-Time / Advisory Role")}</option>
                  <option value="General Conversation">{t("Coffee Chat / Just Saying Hi")}</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold tracking-wide"
                  style={{ color: "var(--text-primary)" }}
                >
                  {t("Message *")}
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  placeholder={t("Tell me about your timeline, tech stack, and goals...")}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl text-sm border-none focus:outline-none focus:ring-2 transition-all resize-y"
                  style={{
                    backgroundColor: "var(--bg-pill)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                {submitError && (
                  <p
                    className="mb-3 text-xs leading-relaxed"
                    style={{ color: "#ef4444" }}
                    role="alert"
                  >
                    {submitError}
                  </p>
                )}
                <Button
                  type="submit"
                  size="md"
                  className="w-full"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  icon={
                    isSubmitting ? (
                      <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )
                  }
                >
                  {isSubmitting ? t("Sending note...") : t("Send Message")}
                </Button>
              </div>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}
