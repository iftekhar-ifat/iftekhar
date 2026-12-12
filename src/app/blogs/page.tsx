import { Suspense } from "react";
import MaxWidthWrapper from "@/components/max-width-wrapper";
import { Separator } from "@/components/ui/separator";
import LoadingIndicator from "@/components/loading-indicator";
import BlogCard from "./_components/blog-card";
import { BlogViewProvider, BlogViewToggle } from "./_components/blog-view";

export default function Blogs() {
  return (
    <MaxWidthWrapper className="my-4 md:my-8">
      <BlogViewProvider>
        <div className="flex items-center justify-between gap-4 pb-4">
          <span className="font-mono text-2xl font-bold tracking-wide">
            Blogs
          </span>
          <BlogViewToggle />
        </div>
        <Separator />
        <div className="my-4">
          <Suspense fallback={<LoadingIndicator />}>
            <BlogCard />
          </Suspense>
        </div>
      </BlogViewProvider>
    </MaxWidthWrapper>
  );
}
