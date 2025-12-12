"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Topic } from "@/types/topic";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BookOpen,
  ChevronRight,
  TrendingUp,
  Target,
  Flame,
  Trophy,
} from "lucide-react";
import { getLastVisitedSection } from "@/lib/last-visited";

interface TopicTreeProps {
  topicsByDifficulty: Map<string, Map<string, Topic[]>>;
  difficultyOrder: string[];
}

export function TopicTree({
  topicsByDifficulty,
  difficultyOrder,
}: TopicTreeProps) {
  const [lastVisited, setLastVisited] = useState<{
    difficulty: string;
    sectionName: string;
  } | null>(null);

  useEffect(() => {
    const visited = getLastVisitedSection();
    if (visited) {
      setLastVisited({
        difficulty: visited.difficulty,
        sectionName: visited.sectionName,
      });
    }
  }, []);

  const getDifficultyConfig = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return {
          icon: TrendingUp,
          bg: "bg-gradient-to-br from-green-100/60 to-emerald-100/60 dark:from-green-950/30 dark:to-emerald-950/20",
          border: "border-green-200 dark:border-green-800",
          badge:
            "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300",
          sectionBg: "bg-green-50/50 dark:bg-green-950/10",
          sectionHover: "hover:bg-green-100 dark:hover:bg-green-900/20",
          description: "Perfect for beginners",
        };
      case "Intermediate":
        return {
          icon: Target,
          bg: "bg-gradient-to-br from-yellow-100/60 to-amber-100/60 dark:from-yellow-950/30 dark:to-amber-950/20",
          border: "border-yellow-200 dark:border-yellow-800",
          badge:
            "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300",
          sectionBg: "bg-yellow-50/50 dark:bg-yellow-950/10",
          sectionHover: "hover:bg-yellow-100 dark:hover:bg-yellow-900/20",
          description: "Build on fundamentals",
        };
      case "Hard":
        return {
          icon: Flame,
          bg: "bg-gradient-to-br from-orange-100/60 to-red-100/60 dark:from-orange-950/30 dark:to-red-950/20",
          border: "border-orange-200 dark:border-orange-800",
          badge:
            "bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300",
          sectionBg: "bg-orange-50/50 dark:bg-orange-950/10",
          sectionHover: "hover:bg-orange-100 dark:hover:bg-orange-900/20",
          description: "Challenge yourself",
        };
      case "Tough":
        return {
          icon: Trophy,
          bg: "bg-gradient-to-br from-red-100/60 to-rose-100/60 dark:from-red-950/30 dark:to-rose-950/20",
          border: "border-red-200 dark:border-red-800",
          badge: "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300",
          sectionBg: "bg-red-50/50 dark:bg-red-950/10",
          sectionHover: "hover:bg-red-100 dark:hover:bg-red-900/20",
          description: "Master level",
        };
      default:
        return {
          icon: BookOpen,
          bg: "bg-muted",
          border: "border-border",
          badge: "bg-muted text-muted-foreground",
          sectionBg: "bg-muted/50",
          sectionHover: "hover:bg-muted",
          description: "",
        };
    }
  };

  const getFirstTopicLink = (topics: Topic[]): string => {
    if (topics.length > 0) {
      return topics[0].canonicalLink;
    }
    return "#";
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {difficultyOrder.map((difficulty) => {
          const sections = topicsByDifficulty.get(difficulty);
          if (!sections || sections.size === 0) return null;

          const config = getDifficultyConfig(difficulty);
          const totalTopics = Array.from(sections.values()).reduce(
            (sum, topics) => sum + topics.length,
            0
          );

          return (
            <Card
              key={difficulty}
              className={cn(
                "transition-all hover:shadow-lg hover:scale-[1.02] flex flex-col",
                config.border
              )}
            >
              <CardHeader className={cn("p-3 pb-2 space-y-0", config.bg)}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    {config.icon && (
                      <config.icon className="h-5 w-5 text-primary/70 shrink-0" />
                    )}
                    <CardTitle
                      className={cn(
                        "text-lg uppercase font-semibold tracking-wide font-mono text-primary/70"
                      )}
                    >
                      {difficulty}
                    </CardTitle>
                  </div>
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-full text-xs font-semibold shrink-0",
                      config.badge
                    )}
                  >
                    {totalTopics}
                  </span>
                </div>
                <CardDescription className="text-xs mt-1">
                  {config.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col p-3 pt-2">
                <div
                  className={cn(
                    "flex flex-wrap gap-2",
                    config.sectionBg,
                    "p-2 rounded-lg"
                  )}
                >
                  {Array.from(sections.entries()).map(
                    ([sectionName, topics]) => {
                      const firstTopicLink = getFirstTopicLink(topics);
                      const isLastVisited =
                        lastVisited &&
                        lastVisited.difficulty === difficulty &&
                        lastVisited.sectionName === sectionName;
                      return (
                        <Link
                          key={sectionName}
                          href={firstTopicLink}
                          className={cn(
                            "group relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-medium transition-all",
                            "bg-background hover:shadow-sm",
                            config.sectionHover,
                            config.border,
                            isLastVisited && "ring-1 ring-primary/30"
                          )}
                        >
                          {isLastVisited && (
                            <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-primary animate-pulse" />
                          )}
                          <BookOpen className="h-3 w-3 text-primary transition-colors shrink-0" />
                          <span className="group-hover:text-primary transition-colors truncate max-w-[120px]">
                            {sectionName}
                          </span>
                          <span className="text-[10px] text-muted-foreground shrink-0">
                            {topics.length}
                          </span>
                          <ChevronRight className="h-3 w-3 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0 opacity-0 group-hover:opacity-100" />
                        </Link>
                      );
                    }
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {difficultyOrder.every(
        (d) =>
          !topicsByDifficulty.has(d) || topicsByDifficulty.get(d)!.size === 0
      ) && (
        <div className="text-center py-12 text-muted-foreground">
          <p>No topics available yet.</p>
          <p className="text-sm mt-2">Check back soon for new content!</p>
        </div>
      )}
    </div>
  );
}
