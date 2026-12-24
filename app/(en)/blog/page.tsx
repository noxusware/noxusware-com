import BlogIndex from "@/components/blog/BlogIndex";
import { route } from "@/components/routes/route";
import { posts, toPreview } from "@/lib/blog";

const { Route, generateMetadata } = route("blog", () => <BlogIndex posts={posts.map(toPreview)} />);

export { Route as default, generateMetadata };
