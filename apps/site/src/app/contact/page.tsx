import { ArrowUpRightIcon, MailIcon } from "lucide-react";
import { exampleProfile } from "@resume-agent/profile";

import { siteConfig } from "@/config/product-config";
import { TailWindColorThemeClasses as tw } from "@/constants/ColorTheme";

export default function Contact() {
  const email = exampleProfile.contact.email;

  return (
    <main
      className={`relative min-h-[calc(100dvh-4.5rem)] overflow-hidden px-6 py-16 lg:px-10 lg:py-24 ${tw.BG_PRIMARY}`}
      id="main-content"
    >
      <div
        aria-hidden="true"
        className="page-grid absolute inset-0 opacity-40 dark:opacity-20"
      />
      <section className="relative mx-auto max-w-4xl rounded-xl border border-forest/10 bg-mist/80 p-8 shadow-lg md:p-12 dark:border-cream/15 dark:bg-night-surface/80">
        <MailIcon
          className="size-7 text-forest dark:text-mint"
          strokeWidth={1.75}
        />
        <p
          className={`mt-8 font-mono text-xs font-medium uppercase tracking-[0.18em] ${tw.TEXT_TERTIARY}`}
        >
          Get in touch
        </p>
        <h1
          className={`mt-4 max-w-2xl text-5xl font-semibold tracking-[-0.05em] ${tw.TEXT_PRIMARY}`}
        >
          {siteConfig.contactHeading}
        </h1>
        <p className={`mt-5 max-w-2xl text-lg leading-8 ${tw.TEXT_SECONDARY}`}>
          {siteConfig.contactDescription}
        </p>
        {email ? (
          <a
            className={`mt-10 inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-px ${tw.BTN_PRIMARY}`}
            href={`mailto:${email}`}
          >
            {email}
            <ArrowUpRightIcon className="size-4" strokeWidth={1.75} />
          </a>
        ) : (
          <p className={`mt-8 ${tw.TEXT_SECONDARY}`}>
            Contact details are not published in this profile.
          </p>
        )}
      </section>
    </main>
  );
}
