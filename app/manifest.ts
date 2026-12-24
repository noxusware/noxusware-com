import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: "Websites, social media and AI marketing plans for growing businesses.",
    start_url: "/",
    display: "browser",
    background_color: "#f5f5f7",
    theme_color: "#f5f5f7",
    icons: [{ src: "/logo.png", sizes: "624x624", type: "image/png" }],
  };
}
