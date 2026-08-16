import { ProjectListing } from "@/components/projects/ProjectListing";
import { TailWindColorThemeClasses as tw } from "@/constants/ColorTheme";
import Projects from "@/example-data/Projects";

export default function Portfolio() {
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
        <p
          className={`font-mono text-xs font-medium uppercase tracking-[0.18em] ${tw.TEXT_TERTIARY}`}
        >
          Selected work
        </p>
        <h1
          className={`mt-4 text-5xl font-semibold tracking-[-0.05em] ${tw.TEXT_PRIMARY}`}
        >
          Projects
        </h1>
        <p className={`mt-5 max-w-2xl text-lg leading-8 ${tw.TEXT_SECONDARY}`}>
          A closer look at products, systems, and experiences I have helped
          bring to life.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {Projects.map((project) => (
            <ProjectListing
              href={`/projects/${project.id}`}
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
