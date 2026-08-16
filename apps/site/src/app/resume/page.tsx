"use client";

import { FileDownIcon, LoaderCircleIcon } from "lucide-react";
import { useState } from "react";
import { exampleProfile } from "@resume-agent/profile";

import ResumeTimeline from "@/components/resume/ResumeTimeline";
import { siteConfig } from "@/config/product-config";
import { TailWindColorThemeClasses as tw } from "@/constants/ColorTheme";
import PdfService from "@/services/PdfService";

export default function Resume() {
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  async function handleDownloadResume() {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      const pdfBlob = await new PdfService().generateResumePdf();
      const downloadUrl = URL.createObjectURL(pdfBlob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = siteConfig.resumeFileName;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 0);
    } finally {
      setIsGeneratingPdf(false);
    }
  }

  return (
    <main
      className={`relative min-h-screen overflow-hidden px-6 py-16 lg:px-10 lg:py-20 ${tw.BG_PRIMARY}`}
      id="main-content"
    >
      <div
        aria-hidden="true"
        className="page-grid absolute inset-x-0 top-0 h-[34rem] opacity-35 dark:opacity-20"
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p
              className={`font-mono text-xs font-medium uppercase tracking-[0.18em] ${tw.TEXT_TERTIARY}`}
            >
              Experience
            </p>
            <h1
              className={`mt-4 text-5xl font-semibold tracking-[-0.05em] ${tw.TEXT_PRIMARY}`}
            >
              Resume
            </h1>
            <p
              className={`mt-5 max-w-2xl text-lg leading-8 ${tw.TEXT_SECONDARY}`}
            >
              {exampleProfile.summary}
            </p>
          </div>
          <button
            className={`inline-flex flex-none items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 ${tw.BTN_PRIMARY}`}
            disabled={isGeneratingPdf}
            onClick={handleDownloadResume}
            type="button"
          >
            {isGeneratingPdf ? (
              <LoaderCircleIcon className="size-4 animate-spin" />
            ) : (
              <FileDownIcon className="size-4" />
            )}
            {isGeneratingPdf ? "Generating PDF…" : "Download resume"}
          </button>
        </div>
        <ResumeTimeline />
      </div>
    </main>
  );
}
