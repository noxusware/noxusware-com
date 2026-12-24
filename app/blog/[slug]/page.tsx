import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/blog/Article";
import JsonLd from "@/components/seo/JsonLd";
import { getPost, posts, toPreview } from "@/lib/blog";
import { SITE_NAME, breadcrumbs, companyRef, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const { title, summary, coverAlt } = post.text.en;
  const path = `/blog/${slug}/`;
  return {
    title: { absolute: `${title} | ${SITE_NAME}` },
    description: summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title,
      description: summary,
      url: path,
      publishedTime: post.date,
      images: [{ url: post.cover, alt: coverAlt }],
    },
    twitter: { card: "summary_large_image", title, description: summary, images: [post.cover] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { title, summary } = post.text.en;
  const path = `/blog/${slug}/`;
  const article = {
    "@type": "BlogPosting",
    headline: title,
    description: summary,
    image: siteUrl(post.cover),
    datePublished: post.date,
    url: siteUrl(path),
    mainEntityOfPage: siteUrl(path),
    author: companyRef,
    publisher: companyRef,
  };
  return (
    <>
      <JsonLd items={[article, breadcrumbs(["Blog", "/blog/"], [title, path])]} />
      <Article
        post={post}
        others={posts.filter((other) => other.slug !== slug).map(toPreview)}
        topic={slug.includes("website") ? "website" : "leedza"}
      />
    </>
  );
}
