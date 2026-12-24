import type { MetadataRoute } from "next";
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
  "/blog/three-month-marketing-plan/",
  "/blog/split-a-small-marketing-budget/",
  "/blog/website-launch-checklist/",
  "/privacy/",
  "/terms/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: siteUrl(path) }));
}
