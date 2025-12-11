"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Topic } from "@/types/topic";

interface TopicTreeProps {
  topicsByDifficulty: Map<string, Map<string, Topic[]>>;
  difficultyOrder: string[];
}

export function TopicTree({
  topicsByDifficulty,
  difficultyOrder,
}: TopicTreeProps) {
  const [expandedDifficulties, setExpandedDifficulties] = useState<Set<string>>(
    new Set()
  );
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set()
  );

  const toggleDifficulty = (difficulty: string) => {
    const newSet = new Set(expandedDifficulties);
    if (newSet.has(difficulty)) {
      newSet.delete(difficulty);
    } else {
      newSet.add(difficulty);
    }
    setExpandedDifficulties(newSet);
  };

  const toggleSection = (key: string) => {
    const newSet = new Set(expandedSections);
    if (newSet.has(key)) {
      newSet.delete(key);
    } else {
      newSet.add(key);
    }
    setExpandedSections(newSet);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "text-green-600 dark:text-green-400";
      case "Intermediate":
        return "text-yellow-600 dark:text-yellow-400";
      case "Hard":
        return "text-orange-600 dark:text-orange-400";
      case "Tough":
        return "text-red-600 dark:text-red-400";
      default:
        return "text-foreground";
    }
  };

  const getDifficultyEmoji = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "🟢";
      case "Intermediate":
        return "🟡";
      case "Hard":
        return "🟠";
      case "Tough":
        return "🔴";
      default:
        return "⚪";
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Table of Contents</h2>

      {difficultyOrder.map((difficulty) => {
        const sections = topicsByDifficulty.get(difficulty);
        if (!sections || sections.size === 0) return null;

        const isDifficultyExpanded = expandedDifficulties.has(difficulty);

        return (
          <div
            key={difficulty}
            className="border rounded-lg overflow-hidden bg-card"
          >
            {/* Difficulty Header */}
            <button
              onClick={() => toggleDifficulty(difficulty)}
              className="w-full flex items-center justify-between p-4 hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                {isDifficultyExpanded ? (
                  <ChevronDown className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                )}
                <h3
                  className={cn(
                    "text-xl font-semibold flex items-center gap-2",
                    getDifficultyColor(difficulty)
                  )}
                >
                  <span>{getDifficultyEmoji(difficulty)}</span>
                  <span>{difficulty}</span>
                </h3>
                <span className="text-sm text-muted-foreground">
                  (
                  {Array.from(sections.values()).reduce(
                    (sum, topics) => sum + topics.length,
                    0
                  )}{" "}
                  topics)
                </span>
              </div>
            </button>

            {/* Sections */}
            {isDifficultyExpanded && (
              <div className="border-t bg-muted/30">
                {Array.from(sections.entries()).map(
                  ([sectionName, topics]) => {
                    const sectionKey = `${difficulty}-${sectionName}`;
                    const isSectionExpanded =
                      expandedSections.has(sectionKey);

                    return (
                      <div key={sectionName}>
                        {/* Section Header */}
                        <button
                          onClick={() => toggleSection(sectionKey)}
                          className="w-full flex items-center justify-between p-3 pl-8 hover:bg-accent/30 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            {isSectionExpanded ? (
                              <ChevronDown className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-muted-foreground" />
                            )}
                            <span className="font-medium">{sectionName}</span>
                            <span className="text-xs text-muted-foreground">
                              ({topics.length})
                            </span>
                          </div>
                        </button>

                        {/* Patterns/Topics */}
                        {isSectionExpanded && (
                          <div className="pl-12 pb-2 space-y-1">
                            {topics.map((topic) => (
                              <Link
                                key={topic.id}
                                href={topic.canonicalLink}
                                className="block p-2 rounded hover:bg-accent transition-colors text-sm group"
                              >
                                <div className="font-medium group-hover:text-primary transition-colors">
                                  {topic.pattern}
                                </div>
                                {topic.topicName !== topic.pattern && (
                                  <div className="text-xs text-muted-foreground mt-0.5">
                                    {topic.topicName}
                                  </div>
                                )}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }
                )}
              </div>
            )}
          </div>
        );
      })}

      {difficultyOrder.every(
        (d) =>
          !topicsByDifficulty.has(d) ||
          topicsByDifficulty.get(d)!.size === 0
      ) && (
        <div className="text-center py-12 text-muted-foreground">
          <p>No topics available yet.</p>
          <p className="text-sm mt-2">Check back soon for new content!</p>
        </div>
      )}
    </div>
  );
}

