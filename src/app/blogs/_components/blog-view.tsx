"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { CalendarArrowDown, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export type BlogView = "latest" | "type";

const BlogViewContext = createContext<{
  view: BlogView;
  setView: (view: BlogView) => void;
} | null>(null);

export function BlogViewProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<BlogView>("latest");
  return (
    <BlogViewContext.Provider value={{ view, setView }}>
      {children}
    </BlogViewContext.Provider>
  );
}

export function useBlogView() {
  const ctx = useContext(BlogViewContext);
  if (!ctx) throw new Error("useBlogView must be used inside BlogViewProvider");
  return ctx;
}

export function BlogViewToggle() {
  const { view, setView } = useBlogView();

  return (
    <div
      role="group"
      aria-label="Sort blogs"
      className="inline-flex rounded-md border p-0.5 font-mono text-xs"
    >
      <ToggleButton
        active={view === "latest"}
        onClick={() => setView("latest")}
      >
        <CalendarArrowDown size={14} />
        Latest
      </ToggleButton>
      <ToggleButton active={view === "type"} onClick={() => setView("type")}>
        <Layers size={14} />
        By type
      </ToggleButton>
    </div>
  );
}

function ToggleButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex cursor-pointer items-center gap-1.5 rounded-[5px] px-3 py-1.5 transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}
