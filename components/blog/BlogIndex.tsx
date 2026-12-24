"use client";

import Image from "next/image";
import Link from "@/components/nav/LocalLink";
import PostMeta from "@/components/blog/PostMeta";
import PostRows from "@/components/blog/PostRows";
import { ClosingCall, PageHero, PageSection, PillLink } from "@/components/page/kit";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import { useLanguage } from "@/hooks/useLanguage";
import type { PostPreview } from "@/lib/blog";
import { getBlogText } from "@/lib/pages/blog";

export default function BlogIndex({ posts }: { posts: PostPreview[] }) {
  const { lang } = useLanguage();
  const t = getBlogText(lang);
  const [lead, ...rest] = posts;
  const leadText = lead.text[lang];

  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <PageHero title={t.title} lead={t.lead} />

        <article className="container-x pb-16 md:pb-24">
          <Link
            href={`/blog/${lead.slug}/`}
            className="group grid gap-8 md:grid-cols-[1fr_1.25fr] md:items-end md:gap-14"
          >
            <div className="overflow-hidden rounded-[1.75rem]">
              <Image
                src={lead.cover}
                alt={leadText.coverAlt}
                width={840}
                height={1120}
                loading="eager"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
              />
            </div>
            <div className="min-w-0 md:pb-4">
              <PostMeta post={lead} />
              <h2 className="display mt-5 text-[clamp(2.2rem,4.6vw,4.4rem)] underline-offset-[0.12em] group-hover:underline group-hover:decoration-2">
                {leadText.title}
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-normal text-muted md:text-xl">{leadText.summary}</p>
            </div>
          </Link>
        </article>

        {rest.length ? (
          <PageSection title={t.more}>
            <PostRows posts={rest} />
          </PageSection>
        ) : null}

        <ClosingCall
          title={t.ask.title}
          body={t.ask.body}
          action={<PillLink href="/inquiry">{t.ask.action}</PillLink>}
        />
      </main>
      <Footer />
    </>
  );
}
