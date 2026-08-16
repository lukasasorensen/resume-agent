"use client";

import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

import Carousel from "@/components/common/Carousel";
import { TailWindColorThemeClasses as tw } from "@/constants/ColorTheme";
import Projects from "@/example-data/Projects";

export default function ProjectDetail() {
  const params = useParams<{ id: string }>();
  const project = Projects.find((item) => item.id === params.id);

  return (
    <main
      className={`min-h-screen px-6 py-12 lg:px-10 lg:py-16 ${tw.BG_PRIMARY}`}
      id="main-content"
    >
      <article className="mx-auto max-w-6xl">
        <Link
          className={`inline-flex items-center gap-2 text-sm font-semibold hover:underline ${tw.TEXT_TERTIARY}`}
          href="/projects"
        >
          <ArrowLeftIcon className="size-4" /> Back to projects
        </Link>
        {project ? (
          <>
            <header className="mt-10 max-w-3xl">
              <p
                className={`font-mono text-xs font-medium uppercase tracking-[0.16em] ${tw.TEXT_TERTIARY}`}
              >
                {project.company || "Project"}
              </p>
              <h1
                className={`mt-4 text-5xl font-semibold tracking-[-0.05em] ${tw.TEXT_PRIMARY}`}
              >
                {project.title}
              </h1>
              <p className={`mt-5 text-lg leading-8 ${tw.TEXT_SECONDARY}`}>
                {project.shortDescription}
              </p>
            </header>
            <div className="mt-10">
              {project.detailImages?.length ? (
                <Carousel images={project.detailImages} />
              ) : project.imageSrc ? (
                <div className="relative aspect-[16/8] overflow-hidden rounded-xl bg-mist dark:bg-night-raised">
                  <Image
                    alt=""
                    className="object-cover"
                    fill
                    sizes="100vw"
                    src={project.imageSrc}
                  />
                </div>
              ) : null}
            </div>
            <p
              className={`mt-10 max-w-3xl whitespace-pre-line text-base leading-8 ${tw.TEXT_SECONDARY}`}
            >
              {project.description}
            </p>
          </>
        ) : (
          <h1 className={`mt-12 text-4xl font-semibold ${tw.TEXT_PRIMARY}`}>
            Project not found
          </h1>
        )}
      </article>
    </main>
  );
}
