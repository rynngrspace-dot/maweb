import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { useTranslation } from "@/context/LayoutContext";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  ArrowRight,
  Mail,
  Download,
} from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  const t = useTranslation();

  return (
    <section className="space-y-6 pt-2 pb-6 lg:space-y-7 2xl:space-y-8">
      {/* Top Tag & Status */}
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="status" size="md">
          {t(PERSONAL_INFO.status)}
        </Badge>
      </div>

      {/* Main Headline */}
      <div className="space-y-4 max-w-3xl">
        <h1
          className="text-3xl sm:text-5xl lg:text-5xl 2xl:text-6xl font-extrabold tracking-tight leading-[1.1]"
          style={{ color: "var(--text-primary)" }}
        >
          {t("Engineering fluid interfaces & scalable web systems.")}
          <Image
            src="/assets/icons/chatbot.gif"
            alt=""
            width={32}
            height={32}
            unoptimized
            className="ml-2 inline-block h-8 w-8 align-middle object-contain sm:h-10 sm:w-10 2xl:h-12 2xl:w-12"
          />
        </h1>
        <p
          className="text-base sm:text-lg lg:text-lg 2xl:text-xl leading-relaxed max-w-2xl font-normal"
          style={{ color: "var(--text-secondary)" }}
        >
          {t("Hi, I'm")} <span className="font-semibold" style={{ color: "var(--text-primary)" }}>{PERSONAL_INFO.name}</span>. {t(PERSONAL_INFO.shortBio)}
        </p>
      </div>

      {/* CTAs */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Button
          href="/projects"
          size="lg"
          variant="primary"
          iconRight={<ArrowRight className="w-4 h-4" />}
        >
          {t("Explore Projects")}
        </Button>
        <Button
          href="/contact"
          size="lg"
          variant="secondary"
          icon={<Mail className="w-4 h-4" />}
        >
          {t("Get In Touch")}
        </Button>
        <Button
          href="/resume.pdf"
          size="lg"
          variant="outline"
          external
          icon={<Download className="w-4 h-4" />}
        >
          {t("Resume")}
        </Button>
      </div>

    </section>
  );
}
