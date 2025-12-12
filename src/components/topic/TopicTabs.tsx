"use client";

import { useState, useRef } from "react";
import { ContentTabs } from "@/types/content";
import { cn } from "@/lib/utils";
import {
  ExternalLink,
  Lightbulb,
  GitBranch,
  Code2,
  Sparkles,
} from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface TopicTabsProps {
  tabs: ContentTabs;
}

const TAB_NAMES = ["concept", "pattern", "code", "tips"] as const;

const TAB_ICONS = {
  concept: Lightbulb,
  pattern: GitBranch,
  code: Code2,
  tips: Sparkles,
} as const;

type TabName = (typeof TAB_NAMES)[number];

export function TopicTabs({ tabs }: TopicTabsProps) {
  const [activeTab, setActiveTab] = useState<TabName>("concept");
  const [codeLanguage, setCodeLanguage] = useState<"javascript" | "typescript">(
    "javascript"
  );
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const minSwipeDistance = 50;

  // Check if touch target is within a code block (syntax highlighter or pre element)
  const isCodeBlockInteraction = (target: EventTarget | null): boolean => {
    if (!target || !(target instanceof Element)) return false;

    // Check if target is within a code block, pre element, or syntax highlighter
    const element = target as Element;
    const isCodeElement =
      element.tagName === "PRE" ||
      element.tagName === "CODE" ||
      element.closest("pre") !== null ||
      element.closest("code") !== null ||
      element.closest('[class*="syntax-highlighter"]') !== null ||
      element.closest('[class*="prism"]') !== null;

    return isCodeElement;
  };

  const onTouchStart = (e: React.TouchEvent) => {
    // Don't register swipe if touching a code block
    if (isCodeBlockInteraction(e.target)) {
      return;
    }
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    // Don't register swipe if touching a code block
    if (isCodeBlockInteraction(e.target)) {
      return;
    }
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    // Don't register swipe if touching a code block
    if (isCodeBlockInteraction(e.target)) {
      setTouchStart(null);
      setTouchEnd(null);
      return;
    }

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
          <div className="p-4 md:p-6 space-y-6">
            <div>
              <h3 className="font-semibold text-base text-foreground mb-3">
                Summary
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {tabs.concept.summary}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-base text-foreground mb-3">
                Intuition
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {tabs.concept.intuition}
              </p>
            </div>
            <div className="border rounded-lg p-4 bg-muted/30">
              <h3 className="font-semibold text-sm text-foreground mb-3">
                Example
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-muted-foreground font-medium">
                    Input:{" "}
                  </span>
                  <span className="font-mono font-semibold text-foreground">
                    {tabs.concept.example.input}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground font-medium">
                    Output:{" "}
                  </span>
                  <span className="font-mono font-semibold text-foreground">
                    {tabs.concept.example.output}
                  </span>
                </div>
                <div className="pt-3 border-t">
                  <span className="text-muted-foreground font-medium">
                    Explanation:{" "}
                  </span>
                  <span className="text-muted-foreground">
                    {tabs.concept.example.explanation}
                  </span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-base text-foreground mb-3">
                Core Concepts
              </h3>
              <ul className="space-y-2">
                {tabs.concept.coreConcepts.map((concept, idx) => (
                  <li key={idx} className="flex gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span className="text-muted-foreground flex-1">
                      {concept}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case "pattern":
        return (
          <div className="p-4 md:p-6 space-y-6">
            <div>
              <h3 className="font-semibold text-base text-foreground mb-4">
                Pattern Steps
              </h3>
              <ol className="space-y-3">
                {tabs.pattern.patternSteps.map((step, idx) => (
                  <li key={idx} className="flex gap-3 text-sm leading-relaxed">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary font-semibold flex items-center justify-center text-xs">
                      {idx + 1}
                    </span>
                    <span className="text-muted-foreground flex-1 pt-0.5">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="font-semibold text-sm text-foreground mb-3">
                Pseudocode
              </h3>
              <div
                className="rounded-lg overflow-hidden border bg-card"
                data-pseudocode
              >
                <div className="bg-muted/50 px-4 py-2 border-b">
                  <span className="text-xs font-medium text-muted-foreground">
                    Pseudocode
                  </span>
                </div>
                <div data-syntax-highlighter>
                  <SyntaxHighlighter
                    language="javascript"
                    style={oneDark}
                    customStyle={{
                      margin: 0,
                      padding: "1rem",
                      fontSize: "0.875rem",
                      lineHeight: "1.5",
                    }}
                    showLineNumbers
                    wrapLines
                  >
                    {tabs.pattern.pseudocode}
                  </SyntaxHighlighter>
                </div>
              </div>
            </div>
            {tabs.pattern.variants.length > 0 && (
              <div>
                <h3 className="font-semibold text-base text-foreground mb-4">
                  Variants
                </h3>
                <div className="space-y-3">
                  {tabs.pattern.variants.map((variant, idx) => (
                    <div
                      key={idx}
                      className="border rounded-lg p-4 bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <div className="font-semibold text-sm text-foreground mb-2">
                        {variant.title}
                      </div>
                      <div className="text-sm text-muted-foreground leading-relaxed">
                        {variant.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="flex gap-6 p-4 bg-muted/30 rounded-lg border">
              <div className="flex-1">
                <div className="text-xs text-muted-foreground mb-1">
                  Time Complexity
                </div>
                <div className="text-base font-semibold text-foreground">
                  {tabs.pattern.complexityAnalysis.time}
                </div>
              </div>
              <div className="w-px bg-border" />
              <div className="flex-1">
                <div className="text-xs text-muted-foreground mb-1">
                  Space Complexity
                </div>
                <div className="text-base font-semibold text-foreground">
                  {tabs.pattern.complexityAnalysis.space}
                </div>
              </div>
            </div>
          </div>
        );

      case "code":
        return (
          <div className="p-4 md:p-6 space-y-6">
            {/* Code Language Toggle */}
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-base text-foreground">
                Code Implementation
              </h3>
              <div className="relative inline-flex items-center bg-muted rounded-lg p-1 border">
                <button
                  onClick={() => setCodeLanguage("javascript")}
                  className={cn(
                    "relative px-4 py-1.5 text-xs font-medium rounded-md transition-all duration-200 z-10",
                    codeLanguage === "javascript"
                      ? "text-yellow-900 bg-yellow-200 dark:bg-yellow-900/40 dark:text-yellow-200 shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span className="font-mono">JS</span>
                </button>
                <button
                  onClick={() => setCodeLanguage("typescript")}
                  className={cn(
                    "relative px-4 py-1.5 text-xs font-medium rounded-md transition-all duration-200 z-10",
                    codeLanguage === "typescript"
                      ? "text-blue-900 bg-blue-200 dark:bg-blue-900/40 dark:text-blue-200 shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span className="font-mono">TS</span>
                </button>
              </div>
            </div>

            {/* Code Block */}
            <div
              className="rounded-lg overflow-hidden border bg-card"
              data-code-block
            >
              <div className="bg-muted/50 px-4 py-2 border-b flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  {codeLanguage === "javascript" ? "JavaScript" : "TypeScript"}
                </span>
                <span className="text-xs text-muted-foreground">
                  {codeLanguage === "javascript" ? ".js" : ".ts"}
                </span>
              </div>
              <div data-syntax-highlighter>
                <SyntaxHighlighter
                  language={codeLanguage}
                  style={oneDark}
                  customStyle={{
                    margin: 0,
                    padding: "1rem",
                    fontSize: "0.875rem",
                    lineHeight: "1.5",
                  }}
                  showLineNumbers
                  wrapLines
                >
                  {codeLanguage === "javascript"
                    ? tabs.code.javascript
                    : tabs.code.typescript}
                </SyntaxHighlighter>
              </div>
            </div>

            {/* Code Explanation */}
            <div className="bg-muted/30 rounded-lg p-4 border">
              <h3 className="font-semibold text-sm text-foreground mb-2">
                Code Explanation
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {tabs.code.codeExplanation}
              </p>
            </div>

            {/* Tricky Parts */}
            {tabs.code.trickyParts.length > 0 && (
              <div>
                <h3 className="font-semibold text-sm text-foreground mb-3">
                  Tricky Parts
                </h3>
                <ul className="space-y-2">
                  {tabs.code.trickyParts.map((part, idx) => (
                    <li
                      key={idx}
                      className="flex gap-2 text-sm leading-relaxed"
                    >
                      <span className="text-primary mt-1">•</span>
                      <span className="text-muted-foreground flex-1">
                        {part}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Complexity */}
            <div className="flex gap-6 p-4 bg-muted/30 rounded-lg border">
              <div className="flex-1">
                <div className="text-xs text-muted-foreground mb-1">
                  Time Complexity
                </div>
                <div className="text-base font-semibold text-foreground">
                  {tabs.code.complexity.time}
                </div>
              </div>
              <div className="w-px bg-border" />
              <div className="flex-1">
                <div className="text-xs text-muted-foreground mb-1">
                  Space Complexity
                </div>
                <div className="text-base font-semibold text-foreground">
                  {tabs.code.complexity.space}
                </div>
              </div>
            </div>
          </div>
        );

      case "tips":
        return (
          <div className="p-4 md:p-6 space-y-6">
            {tabs.tips.edgeCases.length > 0 && (
              <div>
                <h3 className="font-semibold text-base text-foreground mb-4">
                  Edge Cases
                </h3>
                <ul className="space-y-2">
                  {tabs.tips.edgeCases.map((edgeCase, idx) => (
                    <li key={idx} className="flex gap-2 text-sm">
                      <span className="text-primary mt-1">•</span>
                      <span className="text-muted-foreground flex-1 leading-relaxed">
                        {edgeCase}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {tabs.tips.quickSolve.length > 0 && (
              <div>
                <h3 className="font-semibold text-base text-foreground mb-4">
                  Quick Solve
                </h3>
                <ul className="space-y-2">
                  {tabs.tips.quickSolve.map((tip, idx) => (
                    <li key={idx} className="flex gap-2 text-sm">
                      <span className="text-primary mt-1">•</span>
                      <span className="text-muted-foreground flex-1 leading-relaxed">
                        {tip}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {tabs.faang.askedAt.length > 0 && (
              <div>
                <h3 className="font-semibold text-base text-foreground mb-4">
                  Asked At
                </h3>
                <div className="space-y-3">
                  {tabs.faang.askedAt.map((item, idx) => (
                    <div
                      key={idx}
                      className="border rounded-lg p-4 bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <div className="font-semibold text-sm text-foreground mb-1">
                        {item.company}
                      </div>
                      <div className="text-muted-foreground text-xs">
                        {item.year} • {item.notes}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {(tabs.faang.leetcodeLinks.length > 0 ||
              tabs.faang.otherReads.length > 0) && (
              <div>
                <h3 className="font-semibold text-base text-foreground mb-4">
                  Resources
                </h3>
                <div className="space-y-2">
                  {tabs.faang.leetcodeLinks.map((link, idx) => (
                    <a
                      key={`leetcode-${idx}`}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 border rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors group"
                    >
                      <span className="flex-1 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                        {link.title}
                      </span>
                      <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                    </a>
                  ))}
                  {tabs.faang.otherReads.map((read, idx) => (
                    <a
                      key={`read-${idx}`}
                      href={read.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 border rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors group"
                    >
                      <span className="flex-1 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                        {read.title}
                      </span>
                      <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                    </a>
                  ))}
                </div>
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
      <div className="flex gap-1 p-2 border-b bg-muted/30 overflow-x-auto">
        {TAB_NAMES.map((tabName) => {
          const Icon = TAB_ICONS[tabName];
          return (
            <button
              key={tabName}
              onClick={() => setActiveTab(tabName)}
              className={cn(
                "px-4 py-2 text-xs font-medium rounded-md transition-all whitespace-nowrap capitalize flex items-center gap-2",
                activeTab === tabName
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "hover:bg-muted/50 text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{tabName}</span>
            </button>
          );
        })}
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
