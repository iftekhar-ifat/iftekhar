"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { ArrowUpRight } from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { BlogMetadata } from "@/lib/mdx";
import { useBlogView } from "./blog-view";

const FALLBACK_TYPE = "Other";

export default function BlogList({ blogs }: { blogs: BlogMetadata[] }) {
  const { view } = useBlogView();

  const groups = useMemo(() => {
    const map = new Map<string, BlogMetadata[]>();
    for (const blog of blogs) {
      const key = blog.type?.trim() || FALLBACK_TYPE;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(blog);
    }

    const time = (b: BlogMetadata) => new Date(b.publishedAt).getTime();

    return (
      Array.from(map.entries())
        .map(([type, posts]) => ({
          type,
          // Oldest first inside a group, so series read in order (Part 1 → 4)
          posts: [...posts].sort((a, b) => time(a) - time(b)),
          latest: Math.max(...posts.map(time)),
        }))
        // Groups with the most recent post come first; "Other" always last
        .sort((a, b) => {
          if (a.type === FALLBACK_TYPE) return 1;
          if (b.type === FALLBACK_TYPE) return -1;
          return b.latest - a.latest;
        })
    );
  }, [blogs]);

  return (
    <div>
      {view === "latest" ? (
        <div className="space-y-4">
          {blogs.map((blog) => (
            <BlogItem key={blog.slug} blog={blog} />
          ))}
        </div>
      ) : (
        <div className="space-y-10">
          {groups.map((group) => (
            <section key={group.type} className="space-y-4">
              <h2 className="flex items-baseline gap-2 font-mono text-lg font-semibold tracking-wide">
                {group.type}
                <span className="text-xs font-normal text-muted-foreground">
                  {group.posts.length}{" "}
                  {group.posts.length === 1 ? "post" : "posts"}
                </span>
              </h2>
              <div className="space-y-4">
                {group.posts.map((blog) => (
                  <BlogItem key={blog.slug} blog={blog} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function BlogItem({ blog }: { blog: BlogMetadata }) {
  return (
    <Link href={`/blogs/${blog.slug}`} className="group block">
      <Card className="flex h-full cursor-pointer flex-col justify-between border py-4 transition-all duration-300 hover:scale-[1.01] hover:border-neutral-400">
        <CardHeader>
          <div className="flex items-start gap-4">
            {blog.thumbnail && (
              <div className="relative hidden aspect-1200/630 w-48 shrink-0 overflow-hidden rounded-md border bg-muted sm:block">
                <Image
                  src={blog.thumbnail}
                  alt={blog.title}
                  fill
                  sizes="192px"
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex min-w-0 flex-1 items-start justify-between gap-2">
              <div className="space-y-2">
                <p className="font-mono text-xs text-muted-foreground">
                  {format(new Date(blog.publishedAt), "MMMM d, yyyy")}
                </p>
                <CardTitle className="line-clamp-2 text-xl leading-tight">
                  {blog.title}
                </CardTitle>
                <CardDescription className="line-clamp-2 text-sm text-muted-foreground">
                  {blog.description}
                </CardDescription>
              </div>
              <ArrowUpRight
                size={22}
                className="mt-1 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
              />
            </div>
          </div>
        </CardHeader>
      </Card>
    </Link>
  );
}
