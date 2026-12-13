"use client";

import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTranslation } from "@/context/LayoutContext";

export default function AboutPage() {
  const t = useTranslation();

  return (
    <div className="space-y-8">
      <SectionHeader
        title={t("About Me")}
      />

      <section
        className="grid gap-7 md:grid-cols-[220px_minmax(0,1fr)] md:items-start"
      >
        <div className="relative mx-auto aspect-[4/5] w-52 shrink-0 overflow-hidden rounded-2xl md:mx-0 md:w-full">
          <Image
            src="/assets/images/pasfoto.jpg"
            alt="Portrait of Riyan Nugraha"
            fill
            sizes="(max-width: 768px) 208px, 220px"
            className="object-cover"
          />
        </div>

        <div className="min-w-0 flex-1 py-1">
          <div
            className="space-y-4 text-sm leading-7 sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            <p>
              {t("Hello, I'm Riyan Nugraha, usually called Riyan. I recently graduated with a Bachelor's degree in Informatics Engineering from Universitas Teknologi Bandung.")}
            </p>
            <p>
              {t("During college, I worked on a range of freelance projects, building websites, Progressive Web Apps (PWAs), and mobile applications. Each project brought different needs and challenges, helping me learn how to adapt and turn ideas into useful digital products. Working across these platforms also gave me a broader perspective on how people use digital products in different ways.")}
            </p>
            <p>
              {t("I enjoy learning new technologies and approaching each project with curiosity. I’m especially drawn to ideas that are unconventional but still solve real problems. For me, the best projects combine creativity with a clear, practical purpose.")}
            </p>
          </div>

          <h2
            className="mt-7 max-w-2xl text-xl font-bold leading-snug tracking-tight sm:text-2xl"
            style={{ color: "var(--text-primary)" }}
          >
            {t("Creative ideas. Real solutions.")}
          </h2>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <div
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold"
              style={{ backgroundColor: "var(--bg-pill)", color: "var(--text-primary)" }}
            >
              <MapPin className="h-4 w-4" style={{ color: "var(--accent)" }} />
              {t("Indonesia")}
            </div>
          </div>
        </div>
      </section>

      <section
        className="flex flex-col gap-5 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
        style={{ borderColor: "var(--bg-pill)" }}
      >
        <div className="max-w-xl">
          <h2 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
            {t("Have an interesting idea or project in mind?")}
          </h2>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {t("Let’s turn it into something useful, thoughtful, and a little unexpected.")}
          </p>
        </div>
        <Button
          href="/contact"
          variant="primary"
          size="md"
          iconRight={<ArrowRight className="h-4 w-4" />}
        >
          {t("Let’s Connect")}
        </Button>
      </section>
    </div>
  );
}
