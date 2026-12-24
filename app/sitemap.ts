import type { MetadataRoute } from "next";
import { posts } from "@/lib/blog";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

const paths = [
  "/",
  "/leedza/",
  "/website-development/",
  "/social-media-management/",
  "/b2b-online-services/",
  "/about/",
  "/team/",
  "/career/",
  "/inquiry/",
  "/blog/",
  "/privacy/",
  "/terms/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...paths.map((path) => ({ url: siteUrl(path) })),
    ...posts.map((post) => ({ url: siteUrl(`/blog/${post.slug}/`), lastModified: post.date })),
  ];
}
