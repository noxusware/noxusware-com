import BlogIndex from "@/components/blog/BlogIndex";
import { route } from "@/components/routes/route";
import { posts, toPreview } from "@/lib/blog";

const { Route, generateMetadata } = route("blog", ({ lang }) => (
  <BlogIndex posts={posts.map((post) => toPreview(post, lang))} />
));

export { Route as default, generateMetadata };
