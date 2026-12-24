"use client";

import Image from "next/image";
import Link from "@/components/nav/LocalLink";
import ArticleBody from "@/components/blog/ArticleBody";
import PostMeta from "@/components/blog/PostMeta";
import PostRows from "@/components/blog/PostRows";
import { ClosingCall, PageSection, PillLink } from "@/components/page/kit";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import { useLanguage } from "@/hooks/useLanguage";
import type { PostPreview } from "@/lib/blog";
import type { BlogPost } from "@/lib/blog/types";
import { getBlogText } from "@/lib/pages/blog";

export type ArticleTopic = "leedza" | "website" | "social";

const PAGE: Record<ArticleTopic, string> = {
  leedza: "/leedza",
  website: "/website-development",
  social: "/social-media-management",
};

export default function Article({
  post,
  others,
  topic,
}: {
  post: BlogPost;
  others: PostPreview[];
  /** What the closing link leads to. */
  topic: ArticleTopic;
}) {
  const { lang } = useLanguage();
  const t = getBlogText(lang);
  const text = post.text[lang];
  const call = t[topic];

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <article>
          <header className="container-x pb-14 pt-10 md:pb-20 md:pt-16">
            <Link
              href="/blog/"
              className="inline-flex min-h-11 items-center gap-2 font-medium text-muted transition-colors hover:text-ink"
            >
              <span aria-hidden="true" className="rtl:-scale-x-100">
                ←
              </span>
              {t.back}
            </Link>
            <div className="mt-6 grid gap-10 md:mt-10 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-16">
              <div className="min-w-0">
                <h1 className="display text-[clamp(2.5rem,5.6vw,5.4rem)]">{text.title}</h1>
                <p className="mt-7 max-w-2xl text-lg leading-normal text-muted md:text-xl">{text.summary}</p>
                <PostMeta post={post} className="mt-8" />
              </div>
              <Image
                src={post.cover}
                alt={text.coverAlt}
                width={840}
                height={1120}
                loading="eager"
                className="aspect-[4/5] w-full rounded-[1.75rem] object-cover lg:aspect-[3/4]"
              />
            </div>
          </header>
          <div className="container-x pb-16 md:pb-24">
            <ArticleBody blocks={text.blocks} tableLabel={t.table} />
          </div>
        </article>

        {others.length ? (
          <PageSection title={t.readNext}>
            <PostRows posts={others} />
          </PageSection>
        ) : null}

        <ClosingCall
          title={call.title}
          body={call.body}
          action={
            <PillLink href={PAGE[topic]}>{call.action}</PillLink>
          }
        />
      </main>
      <Footer />
    </>
  );
}
