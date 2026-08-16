"use client";

import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

import Carousel from "@/components/common/Carousel";
import { TailWindColorThemeClasses as tw } from "@/constants/ColorTheme";
import Articles from "@/example-data/Articles";

export default function BlogArticle() {
  const params = useParams<{ id: string }>();
  const article = Articles.find((item) => item.id === params.id);

  return (
    <main
      className={`min-h-screen px-6 py-12 lg:px-10 lg:py-16 ${tw.BG_PRIMARY}`}
      id="main-content"
    >
      <article className="mx-auto max-w-5xl">
        <Link
          className={`inline-flex items-center gap-2 text-sm font-semibold hover:underline ${tw.TEXT_TERTIARY}`}
          href="/blog"
        >
          <ArrowLeftIcon className="size-4" /> Back to blog
        </Link>
        {article ? (
          <>
            <header className="mt-10 max-w-3xl">
              <time
                className={`font-mono text-xs font-medium uppercase tracking-[0.16em] ${tw.TEXT_TERTIARY}`}
              >
                {article.createdDate.toLocaleDateString()}
              </time>
              <h1
                className={`mt-4 text-5xl font-semibold tracking-[-0.05em] ${tw.TEXT_PRIMARY}`}
              >
                {article.title}
              </h1>
              <p className={`mt-5 text-lg leading-8 ${tw.TEXT_SECONDARY}`}>
                {article.articleDescription}
              </p>
            </header>
            <div className="mt-10">
              {article.detailImages?.length ? (
                <Carousel images={article.detailImages} />
              ) : article.imageSrc ? (
                <div className="relative aspect-[16/8] overflow-hidden rounded-xl bg-mist dark:bg-night-raised">
                  <Image
                    alt=""
                    className="object-cover"
                    fill
                    sizes="100vw"
                    src={article.imageSrc}
                  />
                </div>
              ) : null}
            </div>
            <Markdown
              className={`markdown mt-12 max-w-3xl ${tw.TEXT_PRIMARY}`}
              remarkPlugins={[remarkGfm]}
            >
              {decodeURIComponent(article.articleText)}
            </Markdown>
          </>
        ) : (
          <h1 className={`mt-12 text-4xl font-semibold ${tw.TEXT_PRIMARY}`}>
            Article not found
          </h1>
        )}
      </article>
    </main>
  );
}
