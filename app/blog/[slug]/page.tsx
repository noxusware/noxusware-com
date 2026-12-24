import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article, { type ArticleTopic } from "@/components/blog/Article";
import JsonLd from "@/components/seo/JsonLd";
import { getPost, posts, toPreview } from "@/lib/blog";
import { SITE_NAME, breadcrumbs, companyRef, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

/** What each article leads to at the end. The rest lead to Leedza. */
const topics: Record<string, ArticleTopic> = {
  "website-launch-checklist": "website",
  "small-business-website-cost": "website",
  "choose-website-company-pune": "website",
  "b2b-product-catalogue-website": "website",
  "google-business-profile-guide": "social",
  "social-media-calendar-small-shop": "social",
};

const topicOf = (slug: string) => topics[slug] ?? "leedza";

/** Three more articles, those on the same subject first. */
const related = (slug: string) =>
  posts
    .filter((other) => other.slug !== slug)
    .sort((a, b) => Number(topicOf(b.slug) === topicOf(slug)) - Number(topicOf(a.slug) === topicOf(slug)))
    .slice(0, 3);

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
        others={related(slug).map(toPreview)}
        topic={topicOf(slug)}
      />
    </>
  );
}
