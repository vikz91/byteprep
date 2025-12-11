// import { notFound } from "next/navigation";
import { TopicTabs } from "@/components/topic/TopicTabs";
import { BottomNavbar } from "@/components/navigation/BottomNavbar";

interface TopicPageProps {
  params: Promise<{
    difficulty: string;
    section: string;
    pattern: string;
  }>;
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { difficulty, section, pattern } = await params;

  // Use lowercase difficulty to match canonicalLink format
  const normalizedDifficulty = difficulty.toLowerCase();
  const sectionSlug = section;
  const patternSlug = pattern;

  console.log("params: ", normalizedDifficulty, sectionSlug, patternSlug);
  // mocked content
  const content = {
    id: "1",
    pattern: "Pattern 1",
    difficulty: "Easy",
    topicName: "Topic 1",
    sectionName: "Section 1",
    tabs: {
      concept: {
        summary: "Summary 1",
        intuition: "Intuition 1",
        example: {
          input: "[2,7,11,15], target=9",
          output: "[0,1]",
          explanation:
            "2 + 7 = 9; when seeing 7, complement 2 exists at index 0.",
        },
        coreConcepts: [
          "hashmap for value->index",
          "single-pass scanning",
          "complement lookup",
          "pair identification",
        ],
      },
      pattern: {
        patternSteps: [
          "Initialize empty map",
          "Iterate array with index i and value v",
          "Compute complement = target - v",
          "If complement in map, return [map[complement], i]",
          "Else store map[v] = i",
        ],
        pseudocode:
          "for i from 0 to n-1: v = nums[i]; c = target - v; if c in map: return [map[c], i]; else map[v]=i",
        variants: [
          {
            title: "All pairs",
            description:
              "Return all unique pairs (use freq map and handle duplicates).",
          },
          {
            title: "Sorted array two-pointer",
            description:
              "If array sorted, use two pointers instead of hashmap.",
          },
        ],
        complexityAnalysis: { time: "O(n)", space: "O(n)" },
      },
      code: {
        javascript:
          "function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const v = nums[i];\n    const c = target - v;\n    if (map.has(c)) return [map.get(c), i];\n    map.set(v, i);\n  }\n  return null;\n}",
        typescript:
          "function twoSumTS(nums: number[], target: number): [number, number] | null {\n  const map = new Map<number, number>();\n  for (let i = 0; i < nums.length; i++) {\n    const v = nums[i];\n    const c = target - v;\n    if (map.has(c)) return [map.get(c)!, i];\n    map.set(v, i);\n  }\n  return null;\n}",
        codeExplanation:
          "Map stores previously-seen values to their indices. For each element we compute its complement and check the map. First successful check returns the indices.",
        trickyParts: [
          "Handling duplicates: map stores latest index — acceptable for single-pair requirement",
          "Integer overflow not an issue in JS for typical interview constraints",
        ],
        complexity: { time: "O(n)", space: "O(n)" },
      },
      faang: {
        askedAt: [
          {
            company: "Various",
            year: 2015,
            notes:
              "Classic easy-level interview question, asked in many SDE rounds.",
          },
        ],
        leetcodeLinks: [
          { title: "Two Sum", url: "https://leetcode.com/problems/two-sum/" },
        ],
        otherReads: [
          {
            title: "Hash map pattern notes",
            url: "https://www.geeksforgeeks.org/two-sum-problem/",
          },
        ],
      },
      tips: {
        edgeCases: [
          "No solution — return null or empty list per spec",
          "Multiple valid pairs — problem may require first found or all pairs",
          "Negative numbers allowed — complements work normally",
        ],
        quickSolve: [
          "Recognize numbers + target -> complements → use hashmap",
          "Sketch: iterate once, check map, set map",
          "If array sorted -> two pointers; mention on whiteboard why O(n)",
        ],
      },
    },
    previous: {
      pattern: "Pattern 2",
      difficulty: "Easy",
      topicId: "2",
      title: "Topic 2",
      canonicalLink: "/easy/section/pattern-2",
    },
    next: {
      pattern: "Pattern 3",
      difficulty: "Easy",
      topicId: "3",
      title: "Topic 3",
      canonicalLink: "/easy/section/pattern-3",
    },
  };

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden pb-16">
      {/* Header */}
      <header className="border-b p-4 bg-background shrink-0">
        <div className="max-w-2xl mx-auto">
          <div className="text-sm text-muted-foreground mb-1">
            {content.sectionName} • {content.difficulty}
          </div>
          <h1 className="text-xl font-bold">{content.topicName}</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden min-h-0">
        <div className="h-full max-w-2xl mx-auto">
          <TopicTabs tabs={content.tabs} />
        </div>
      </main>

      {/* Bottom Navigation Bar */}
      <BottomNavbar
        previous={content.previous}
        next={content.next}
        currentTitle={content.topicName}
      />
    </div>
  );
}
