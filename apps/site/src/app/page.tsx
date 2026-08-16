"use client";

import { ArrowRightIcon, FileTextIcon, MapPinIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { exampleProfile } from "@resume-agent/profile";
import { ResumeAgent } from "@resume-agent/widget/react";

import { assistantConfig, siteConfig } from "@/config/product-config";
import { TailWindColorThemeClasses as tw } from "@/constants/ColorTheme";
import { useThemeContext } from "@/providers/ThemeProvider";

export default function Home() {
  const { theme } = useThemeContext();

  return (
    <main
      className={`relative min-h-[calc(100dvh-4.5rem)] overflow-hidden ${tw.BG_PRIMARY}`}
      id="main-content"
    >
      <div
        aria-hidden="true"
        className="page-grid absolute inset-0 opacity-40 dark:opacity-20"
      />
      <div className="relative mx-auto grid min-h-[calc(100dvh-4.5rem)] w-full max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-[0.78fr_1.22fr] lg:px-10 lg:py-12">
        <section className="max-w-xl">
          <div className="mb-7 flex items-center gap-4">
            <Image
              alt={`${exampleProfile.name} profile placeholder`}
              className="size-20 rounded-full border border-forest/20 object-cover shadow-md dark:border-cream/25"
              height={80}
              priority
              src={siteConfig.profileImage}
              width={80}
            />
            <div>
              <p
                className={`font-mono text-xs font-medium uppercase tracking-[0.18em] ${tw.TEXT_TERTIARY}`}
              >
                Resume &amp; portfolio
              </p>
              {exampleProfile.location && (
                <p
                  className={`mt-2 flex items-center gap-1.5 text-sm ${tw.TEXT_SECONDARY}`}
                >
                  <MapPinIcon className="size-3.5" strokeWidth={1.75} />
                  {exampleProfile.location}
                </p>
              )}
            </div>
          </div>

          <h1
            className={`text-5xl font-semibold leading-[0.98] tracking-[-0.055em] md:text-6xl ${tw.TEXT_PRIMARY}`}
          >
            {exampleProfile.name}
          </h1>
          <p className={`mt-4 text-lg font-medium ${tw.TEXT_TERTIARY}`}>
            {exampleProfile.headline}
          </p>
          <p
            className={`mt-6 max-w-[52ch] text-lg leading-8 ${tw.TEXT_SECONDARY}`}
          >
            {exampleProfile.summary}
          </p>

          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link
              className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-px ${tw.BTN_PRIMARY}`}
              href="/resume"
            >
              View resume
              <ArrowRightIcon className="size-4" strokeWidth={1.75} />
            </Link>
            <a
              className={`inline-flex items-center gap-2 rounded-md py-2 text-sm font-semibold underline decoration-sage-muted underline-offset-4 transition hover:text-forest dark:hover:text-mint ${tw.TEXT_PRIMARY}`}
              href="#resume-assistant"
            >
              <FileTextIcon className="size-4" strokeWidth={1.75} />
              Ask the resume assistant
            </a>
          </div>
        </section>

        <section className="min-w-0 scroll-mt-24" id="resume-assistant">
          <div className="mb-3 flex items-center justify-between gap-4 px-1">
            <p className={`font-mono text-xs ${tw.TEXT_SECONDARY}`}>
              Interactive resume
            </p>
            <p className={`hidden text-xs sm:block ${tw.TEXT_SECONDARY}`}>
              Ask about experience, skills, or projects
            </p>
          </div>
          <ResumeAgent
            gatewayUrl={assistantConfig.gatewayUrl}
            placeholder={assistantConfig.placeholder}
            suggestions={assistantConfig.suggestions}
            theme={assistantConfig.themes[theme]}
            title={assistantConfig.title}
            style={{ maxWidth: "none", width: "100%" }}
          />
        </section>
      </div>
    </main>
  );
}
