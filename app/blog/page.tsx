import BlogIndex from "@/components/blog/BlogIndex";
import { posts, toPreview } from "@/lib/blog";

export default function BlogPage() {
  return <BlogIndex posts={posts.map(toPreview)} />;
}
