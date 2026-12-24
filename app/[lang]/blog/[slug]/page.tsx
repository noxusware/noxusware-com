import { posts } from "@/lib/blog";

export { default, generateMetadata } from "@/app/(en)/blog/[slug]/page";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}
