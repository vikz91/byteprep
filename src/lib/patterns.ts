import { PatternData } from "@/types/pattern";

// Import pattern files statically
import slidingWindowIntermediate from "../../data/patterns/sliding-window-intermediate.json";

// Registry of all pattern files
const patternFiles: Record<string, PatternData> = {
  "sliding-window-intermediate": slidingWindowIntermediate as PatternData,
};

/**
 * Get all available patterns grouped by pattern name and difficulty
 */
export function getAllPatterns(): Map<string, Map<string, PatternData>> {
  const patterns = new Map<string, Map<string, PatternData>>();

  Object.values(patternFiles).forEach((data) => {
    if (!patterns.has(data.pattern)) {
      patterns.set(data.pattern, new Map());
    }
    patterns.get(data.pattern)!.set(data.difficulty, data);
  });

  return patterns;
}

/**
 * Get a specific pattern by pattern name and difficulty
 */
export function getPattern(
  patternName: string,
  difficulty: string
): PatternData | null {
  // Normalize for comparison (case-insensitive, handle spaces/hyphens)
  const normalize = (str: string) =>
    str.toLowerCase().replace(/[\s-]+/g, " ").trim();

  const normalizedPatternName = normalize(patternName);
  const normalizedDifficulty = normalize(difficulty);

  // Find matching pattern by comparing normalized values
  for (const data of Object.values(patternFiles)) {
    if (
      normalize(data.pattern) === normalizedPatternName &&
      normalize(data.difficulty) === normalizedDifficulty
    ) {
      return data;
    }
  }

  return null;
}

/**
 * Get a specific topic from a pattern
 */
export function getTopic(
  patternName: string,
  difficulty: string,
  topicId: string
) {
  const pattern = getPattern(patternName, difficulty);
  if (!pattern) return null;

  const topic = pattern.topics.find((t) => t.id === topicId);
  return topic || null;
}

/**
 * Get all topics for navigation (previous/next)
 */
export function getAllTopics(): Array<{
  pattern: string;
  difficulty: string;
  topic: { id: string; title: string };
}> {
  const allTopics: Array<{
    pattern: string;
    difficulty: string;
    topic: { id: string; title: string };
  }> = [];

  Object.values(patternFiles).forEach((data) => {
    data.topics.forEach((topic) => {
      allTopics.push({
        pattern: data.pattern,
        difficulty: data.difficulty,
        topic: { id: topic.id, title: topic.title },
      });
    });
  });

  return allTopics;
}

/**
 * Get next and previous topics for navigation
 */
export function getAdjacentTopics(
  currentPattern: string,
  currentDifficulty: string,
  currentTopicId: string
) {
  const allTopics = getAllTopics();
  const currentIndex = allTopics.findIndex(
    (t) =>
      t.pattern === currentPattern &&
      t.difficulty === currentDifficulty &&
      t.topic.id === currentTopicId
  );

  if (currentIndex === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: currentIndex > 0 ? allTopics[currentIndex - 1] : null,
    next:
      currentIndex < allTopics.length - 1
        ? allTopics[currentIndex + 1]
        : null,
  };
}

