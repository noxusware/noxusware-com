"use client";

import Image from "next/image";
import Link from "@/components/nav/LocalLink";
import PostMeta from "@/components/blog/PostMeta";
import { useLanguage } from "@/hooks/useLanguage";
import type { PostPreview } from "@/lib/blog";

/** Articles as wide rows between thin lines, with a small photo at the end. */
export default function PostRows({ posts }: { posts: PostPreview[] }) {
  const { lang } = useLanguage();
  return (
    <ul className="border-b border-line">
      {posts.map((post) => {
        const text = post.text[lang];
        return (
          <li key={post.slug} className="border-t border-line">
            <Link
              href={`/blog/${post.slug}/`}
              className="group grid grid-cols-[1fr_6rem] items-start gap-6 py-8 sm:grid-cols-[1fr_9rem] md:gap-12 md:py-10"
            >
              <div className="min-w-0">
                <h3 className="max-w-3xl text-2xl font-medium leading-tight tracking-tight text-balance underline-offset-[0.18em] group-hover:underline group-hover:decoration-1 md:text-4xl md:leading-[1.15]">
                  {text.title}
                </h3>
                <p className="mt-4 hidden max-w-xl text-lg leading-normal text-muted sm:block">{text.summary}</p>
                <PostMeta post={post} className="mt-4 text-sm md:mt-6 md:text-base" />
              </div>
              <Image
                src={post.cover}
                alt={text.coverAlt}
                width={840}
                height={1120}
                className="aspect-[3/4] w-full rounded-xl object-cover"
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
