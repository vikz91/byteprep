"use client";

import Link from "next/link";
import { ArrowLeft, Home, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavItem {
  pattern: string;
  difficulty: string;
  topicId: string;
  title: string;
  canonicalLink?: string;
}

interface BottomNavbarProps {
  previous?: NavItem | null;
  next?: NavItem | null;
  currentTitle?: string;
}

export function BottomNavbar({
  previous,
  next,
  currentTitle,
}: BottomNavbarProps) {
  const getTopicUrl = (item: NavItem) => {
    // Use canonicalLink if available, otherwise construct from pattern/difficulty/topicId
    if (item.canonicalLink) {
      return item.canonicalLink;
    }
    const patternSlug = item.pattern.toLowerCase().replace(/\s+/g, "-");
    const difficultySlug = item.difficulty.toLowerCase().replace(/\s+/g, "-");
    return `/${difficultySlug}/${patternSlug}/${item.topicId}`;
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 z-50">
      <div className="max-w-2xl mx-auto px-4 py-2">
        <div className="flex items-center justify-between gap-2">
          {/* Previous Button */}
          <div className="flex-1 min-w-0">
            {previous ? (
              <Link href={getTopicUrl(previous)} className="block">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start gap-1.5 text-xs"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate hidden sm:inline">Previous</span>
                </Button>
              </Link>
            ) : (
              <div className="w-full" />
            )}
          </div>

          {/* Home Button */}
          <Link href="/" className="shrink-0">
            <Button
              variant="outline"
              size="sm"
              className="h-9 w-9 p-0"
              title="Contents"
            >
              <Home className="h-4 w-4" />
            </Button>
          </Link>

          {/* Next Button */}
          <div className="flex-1 min-w-0">
            {next ? (
              <Link href={getTopicUrl(next)} className="block">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-end gap-1.5 text-xs"
                >
                  <span className="truncate hidden sm:inline">Next</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </Button>
              </Link>
            ) : (
              <div className="w-full" />
            )}
          </div>
        </div>

        {/* Current Topic Title (optional, can be shown on larger screens) */}
        {currentTitle && (
          <div className="text-xs text-muted-foreground text-center mt-1 truncate px-2 hidden sm:block">
            {currentTitle}
          </div>
        )}
      </div>
    </nav>
  );
}
