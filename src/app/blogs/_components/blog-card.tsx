import { getAllBlogsMetadata } from "@/lib/mdx";
import BlogList from "./blog-list";

export default async function BlogCard() {
  const blogs = await getAllBlogsMetadata();

  if (!blogs) return null;

  return <BlogList blogs={blogs} />;
}
