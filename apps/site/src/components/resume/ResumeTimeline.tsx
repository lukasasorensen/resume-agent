import { TailWindColorThemeClasses as tw } from "@/constants/ColorTheme";
import { RESUME } from "@/example-data/Resume";

function renderHighlight(highlight: string) {
  return highlight.split(/(\*\*.*?\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong
        className="font-semibold text-navy dark:text-cream"
        key={`${highlight}-bold-${index}`}
      >
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={`${highlight}-text-${index}`}>{part}</span>
    ),
  );
}

export default function ResumeTimeline() {
  return (
    <section className="mt-14 border-t border-forest/10 pt-10 dark:border-cream/20">
      <div className="grid gap-10 lg:grid-cols-[0.3fr_0.7fr] lg:gap-16">
        <aside>
          <h2
            className={`text-2xl font-semibold tracking-[-0.03em] ${tw.TEXT_PRIMARY}`}
          >
            {RESUME.name}
          </h2>
          <p className={`mt-2 text-sm leading-6 ${tw.TEXT_SECONDARY}`}>
            {RESUME.title}
          </p>
          {RESUME.skills.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {RESUME.skills.map((skill) => (
                <span
                  className="rounded-full border border-forest/15 bg-mist px-3 py-1.5 text-xs font-medium text-forest dark:border-cream/20 dark:bg-night-surface dark:text-sage"
                  key={skill}
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </aside>

        <div className="relative border-l border-forest/15 pl-7 dark:border-cream/20 md:pl-10">
          <div className="space-y-10">
            {RESUME.experience.map(({ company, title, period, highlights }) => (
              <article
                className="relative"
                key={`${company}-${title}-${period}`}
              >
                <span className="absolute -left-[2.15rem] top-1.5 size-3 rounded-full border-2 border-cream bg-forest md:-left-[2.9rem] dark:border-night dark:bg-mint" />
                <time
                  className={`font-mono text-[11px] uppercase tracking-[0.14em] ${tw.TEXT_TERTIARY}`}
                >
                  {period}
                </time>
                <h3
                  className={`mt-2 text-xl font-semibold tracking-[-0.025em] ${tw.TEXT_PRIMARY}`}
                >
                  {title}{" "}
                  <span className={tw.TEXT_SECONDARY}>at {company}</span>
                </h3>
                <ul
                  className={`mt-4 space-y-3 text-sm leading-6 ${tw.TEXT_SECONDARY}`}
                >
                  {highlights.map((highlight) => (
                    <li
                      className="relative pl-5 before:absolute before:left-0 before:top-[0.65rem] before:size-1 before:rounded-full before:bg-forest dark:before:bg-mint"
                      key={highlight}
                    >
                      {renderHighlight(highlight)}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
