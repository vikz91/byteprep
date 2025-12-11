"use client";

import { useState, useRef } from "react";
import { ContentTabs } from "@/types/content";
import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

interface TopicTabsProps {
  tabs: ContentTabs;
}

const TAB_NAMES = ["concept", "pattern", "code", "faang", "tips"] as const;

type TabName = (typeof TAB_NAMES)[number];

export function TopicTabs({ tabs }: TopicTabsProps) {
  const [activeTab, setActiveTab] = useState<TabName>("concept");
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      const currentIndex = TAB_NAMES.indexOf(activeTab);
      if (currentIndex < TAB_NAMES.length - 1) {
        setActiveTab(TAB_NAMES[currentIndex + 1]);
      }
    }

    if (isRightSwipe) {
      const currentIndex = TAB_NAMES.indexOf(activeTab);
      if (currentIndex > 0) {
        setActiveTab(TAB_NAMES[currentIndex - 1]);
      }
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "concept":
        return (
          <div className="p-4 space-y-4">
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                Summary
              </h3>
              <p className="text-base leading-relaxed">
                {tabs.concept.summary}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                Intuition
              </h3>
              <p className="text-base leading-relaxed">
                {tabs.concept.intuition}
              </p>
            </div>
            <div className="border rounded-lg p-4 bg-muted/30">
              <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                Example
              </h3>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Input: </span>
                  <span className="font-mono font-semibold">
                    {tabs.concept.example.input}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Output: </span>
                  <span className="font-mono font-semibold">
                    {tabs.concept.example.output}
                  </span>
                </div>
                <div className="pt-2 border-t">
                  <span className="text-muted-foreground">Explanation: </span>
                  <span>{tabs.concept.example.explanation}</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                Core Concepts
              </h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                {tabs.concept.coreConcepts.map((concept, idx) => (
                  <li key={idx}>{concept}</li>
                ))}
              </ul>
            </div>
          </div>
        );

      case "pattern":
        return (
          <div className="p-4 space-y-4">
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                Pattern Steps
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                {tabs.pattern.patternSteps.map((step, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                Pseudocode
              </h3>
              <pre className="text-xs font-mono bg-muted p-4 rounded-lg overflow-x-auto whitespace-pre-wrap">
                {tabs.pattern.pseudocode}
              </pre>
            </div>
            {tabs.pattern.variants.length > 0 && (
              <div>
                <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                  Variants
                </h3>
                <div className="space-y-2">
                  {tabs.pattern.variants.map((variant, idx) => (
                    <div
                      key={idx}
                      className="border rounded-lg p-3 bg-muted/30 text-sm"
                    >
                      <div className="font-semibold mb-1">{variant.title}</div>
                      <div className="text-muted-foreground">
                        {variant.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                Complexity Analysis
              </h3>
              <div className="flex gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Time: </span>
                  <span className="font-semibold">
                    {tabs.pattern.complexityAnalysis.time}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Space: </span>
                  <span className="font-semibold">
                    {tabs.pattern.complexityAnalysis.space}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );

      case "code":
        return (
          <div className="p-4 space-y-4">
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                JavaScript
              </h3>
              <pre className="text-xs font-mono bg-muted p-4 rounded-lg overflow-x-auto">
                <code>{tabs.code.javascript}</code>
              </pre>
            </div>
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                TypeScript
              </h3>
              <pre className="text-xs font-mono bg-muted p-4 rounded-lg overflow-x-auto">
                <code>{tabs.code.typescript}</code>
              </pre>
            </div>
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                Code Explanation
              </h3>
              <p className="text-sm leading-relaxed">
                {tabs.code.codeExplanation}
              </p>
            </div>
            {tabs.code.trickyParts.length > 0 && (
              <div>
                <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                  Tricky Parts
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  {tabs.code.trickyParts.map((part, idx) => (
                    <li key={idx}>{part}</li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                Complexity
              </h3>
              <div className="flex gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Time: </span>
                  <span className="font-semibold">
                    {tabs.code.complexity.time}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Space: </span>
                  <span className="font-semibold">
                    {tabs.code.complexity.space}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );

      case "faang":
        return (
          <div className="p-4 space-y-4">
            {tabs.faang.askedAt.length > 0 && (
              <div>
                <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                  Asked At
                </h3>
                <div className="space-y-2">
                  {tabs.faang.askedAt.map((item, idx) => (
                    <div
                      key={idx}
                      className="border rounded-lg p-3 bg-muted/30 text-sm"
                    >
                      <div className="font-semibold">{item.company}</div>
                      <div className="text-muted-foreground text-xs">
                        {item.year} • {item.notes}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tabs.faang.leetcodeLinks.length > 0 && (
              <div>
                <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                  LeetCode Links
                </h3>
                <div className="space-y-2">
                  {tabs.faang.leetcodeLinks.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 border rounded-lg bg-muted/30 text-sm hover:bg-muted transition-colors group"
                    >
                      <span className="flex-1">{link.title}</span>
                      <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
                    </a>
                  ))}
                </div>
              </div>
            )}
            {tabs.faang.otherReads.length > 0 && (
              <div>
                <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                  Other Reads
                </h3>
                <div className="space-y-2">
                  {tabs.faang.otherReads.map((read, idx) => (
                    <a
                      key={idx}
                      href={read.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 border rounded-lg bg-muted/30 text-sm hover:bg-muted transition-colors group"
                    >
                      <span className="flex-1">{read.title}</span>
                      <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case "tips":
        return (
          <div className="p-4 space-y-4">
            {tabs.tips.edgeCases.length > 0 && (
              <div>
                <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                  Edge Cases
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  {tabs.tips.edgeCases.map((edgeCase, idx) => (
                    <li key={idx}>{edgeCase}</li>
                  ))}
                </ul>
              </div>
            )}
            {tabs.tips.quickSolve.length > 0 && (
              <div>
                <h3 className="font-semibold text-sm text-muted-foreground mb-2">
                  Quick Solve
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  {tabs.tips.quickSolve.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Tab Indicators */}
      <div className="flex gap-1 p-2 border-b overflow-x-auto">
        {TAB_NAMES.map((tabName) => (
          <button
            key={tabName}
            onClick={() => setActiveTab(tabName)}
            className={cn(
              "px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap capitalize",
              activeTab === tabName
                ? "bg-primary text-primary-foreground"
                : "hover:bg-muted text-muted-foreground"
            )}
          >
            {tabName}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {renderTabContent()}
      </div>
    </div>
  );
}
