import { notFound } from "next/navigation";
import Article, { type ArticleTopic } from "@/components/blog/Article";
import JsonLd from "@/components/seo/JsonLd";
import TextProvider from "@/components/TextProvider";
import { getPost, inLanguage, posts, toPreview } from "@/lib/blog";
import { toLang } from "@/lib/locale";
import { factsOfPost, metadataOfPost } from "@/lib/seo";
import { pickTexts } from "@/lib/texts";

type Props = { params: Promise<{ lang?: string; slug: string }> };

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

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  const post = getPost(slug);
  return post ? metadataOfPost(post, toLang(lang)) : {};
}

export default async function BlogPostPage({ params }: Props) {
  const { lang: code, slug } = await params;
  const lang = toLang(code);
  const post = getPost(slug);
  if (!post) notFound();
  return (
    <>
      <JsonLd items={factsOfPost(post, lang)} />
      <TextProvider texts={pickTexts(lang, ["blog"])}>
        <Article
          post={inLanguage(post, lang)}
          others={related(slug).map((other) => toPreview(other, lang))}
          topic={topicOf(slug)}
        />
      </TextProvider>
    </>
  );
}
