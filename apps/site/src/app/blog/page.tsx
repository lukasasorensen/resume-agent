import { ProjectListing } from "@/components/projects/ProjectListing";
import { TailWindColorThemeClasses as tw } from "@/constants/ColorTheme";
import Articles from "@/example-data/Articles";
import type { IProject } from "@/example-data/Projects";

export default function Blog() {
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
          Notes &amp; ideas
        </p>
        <h1
          className={`mt-4 text-5xl font-semibold tracking-[-0.05em] ${tw.TEXT_PRIMARY}`}
        >
          Blog
        </h1>
        <p className={`mt-5 max-w-2xl text-lg leading-8 ${tw.TEXT_SECONDARY}`}>
          Writing about product engineering, dependable systems, and the craft
          behind useful software.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {Articles.map((article) => {
            const project: IProject = {
              createdDate: article.createdDate,
              description: article.articleText,
              id: article.id,
              imageSrc: article.imageSrc,
              shortDescription: article.articleDescription ?? "",
              title: article.title,
            };
            return (
              <ProjectListing
                href={`/blog/${article.id}`}
                key={article.id}
                project={project}
              />
            );
          })}
        </div>
      </div>
    </main>
  );
}
