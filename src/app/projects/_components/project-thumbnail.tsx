"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { getYouTubeEmbedUrl } from "@/lib/youtube";

export default function ProjectThumbnail({
  thumbnail,
  title,
  demoUrl,
}: {
  thumbnail: string;
  title: string;
  demoUrl?: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const embedUrl = demoUrl ? getYouTubeEmbedUrl(demoUrl) : null;

  if (isPlaying && embedUrl) {
    return (
      <div className="relative w-full aspect-video border rounded-xl overflow-hidden">
        <iframe
          src={embedUrl}
          title={`${title} demo video`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  const image = (
    <Image
      src={thumbnail}
      alt="Project thumbnail"
      width={1200}
      height={630}
      className="w-full h-auto rounded-xl object-contain"
    />
  );

  if (!embedUrl) {
    return <div className="relative w-full h-auto border rounded-xl">{image}</div>;
  }

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      aria-label={`Play ${title} demo video`}
      className="group relative block w-full cursor-pointer border rounded-xl overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
    >
      {image}
      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md border bg-background/80 px-2.5 py-1.5 font-mono text-xs text-muted-foreground shadow-sm backdrop-blur-sm transition-colors group-hover:border-foreground/30 group-hover:text-foreground">
        <Play className="size-3.5 fill-red-500 text-red-500" />
        Watch demo
      </span>
    </button>
  );
}
