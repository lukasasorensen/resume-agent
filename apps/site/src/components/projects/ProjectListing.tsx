import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { TailWindColorThemeClasses as tw } from "@/constants/ColorTheme";

export interface IProjectListingProps {
  href: string;
  project: {
    title?: string;
    createdDate?: Date;
    shortDescription?: string;
    imageSrc?: string;
  };
}

export function ProjectListing({ href, project }: IProjectListingProps) {
  return (
    <Link
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-forest/10 bg-mist/75 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-forest/30 hover:shadow-lg dark:border-cream/15 dark:bg-night-surface/75 dark:hover:border-mint/45"
      href={href}
    >
      {project.imageSrc && (
        <div className="relative h-52 w-full overflow-hidden bg-mist dark:bg-night-raised">
          <Image
            alt=""
            className="object-cover transition duration-500 group-hover:scale-[1.025]"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            src={project.imageSrc}
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h2
            className={`text-xl font-semibold tracking-[-0.025em] ${tw.TEXT_PRIMARY}`}
          >
            {project.title}
          </h2>
          <ArrowUpRightIcon className="mt-1 size-4 flex-none text-forest transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-mint" />
        </div>
        <p className={`mt-3 flex-1 text-sm leading-6 ${tw.TEXT_SECONDARY}`}>
          {project.shortDescription}
        </p>
        {project.createdDate && (
          <time
            className={`mt-6 font-mono text-[11px] uppercase tracking-[0.12em] ${tw.TEXT_TERTIARY}`}
          >
            {project.createdDate.toLocaleDateString()}
          </time>
        )}
      </div>
    </Link>
  );
}
