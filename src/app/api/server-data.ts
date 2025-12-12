import { readFileSync } from "fs";
import { join } from "path";
import { ContentItem } from "@/types/content";
import { Topic } from "@/types/topic";

/**
 * Server-side data loader
 * Loads all data into memory at module initialization
 */

// Content data from NDJSON
let contentCache: ContentItem[] | null = null;

// Topics data from JSON files
let topicsCache: {
  Easy: Topic[];
  Intermediate: Topic[];
  Hard: Topic[];
  Tough: Topic[];
} | null = null;

/**
 * Load all content from content.ndjson
 */
function loadContent(): ContentItem[] {
  // If cache is null or empty array, try to load
  // This handles the case where initial load failed and set cache to []
  if (!contentCache || contentCache.length === 0) {
    // Reset cache to null to allow retry if it was empty
    if (contentCache && contentCache.length === 0) {
      console.warn(
        "[loadContent] Cache was empty, resetting and retrying load..."
      );
      contentCache = null;
    }

    try {
      const filePath = join(process.cwd(), "data", "content.ndjson");
      const fileContent = readFileSync(filePath, "utf-8");
      const lines = fileContent.split("\n").filter((line) => line.trim());

      if (lines.length === 0) {
        console.warn("[loadContent] WARNING: No lines found in file!");
        contentCache = [];
        return contentCache;
      }

      contentCache = lines.map((line, index) => {
        try {
          const parsed = JSON.parse(line) as ContentItem;
          // Verify required fields
          if (!parsed.id || !parsed.canonicalLink) {
            console.warn(
              `[loadContent] Line ${
                index + 1
              } missing required fields (id or canonicalLink)`
            );
          }
          return parsed;
        } catch (error) {
          console.error(
            `[loadContent] Error parsing line ${index + 1} in content.ndjson:`,
            error
          );
          console.error(
            `[loadContent] Line ${index + 1} preview: ${line.substring(
              0,
              200
            )}...`
          );
          throw error;
        }
      });

      console.log(
        `[loadContent] Successfully loaded ${contentCache.length} content items`
      );
    } catch (error) {
      console.error("[loadContent] Error loading content.ndjson:", error);
      if (error instanceof Error) {
        console.error("[loadContent] Error details:", {
          message: error.message,
          stack: error.stack,
        });
      }
      // Set to empty array only if we haven't tried before
      if (!contentCache) {
        contentCache = [];
      }
    }
  } else {
    console.log(
      `[loadContent] Using cached content (${contentCache.length} items)`
    );
  }
  return contentCache;
}

/**
 * Load topics from JSON files
 */
export interface IDifficltyTopicMap {
  Easy: Topic[];
  Intermediate: Topic[];
  Hard: Topic[];
  Tough: Topic[];
}

function loadTopics(): IDifficltyTopicMap {
  if (!topicsCache) {
    try {
      const filePath = join(process.cwd(), "data", "topics.json");
      const fileContent = readFileSync(filePath, "utf-8");
      const allTopics = JSON.parse(fileContent) as Topic[];

      // Group topics by difficulty
      topicsCache = {
        Easy: allTopics.filter((topic) => topic.difficulty === "Easy"),
        Intermediate: allTopics.filter(
          (topic) => topic.difficulty === "Intermediate"
        ),
        Hard: allTopics.filter((topic) => topic.difficulty === "Hard"),
        Tough: allTopics.filter((topic) => topic.difficulty === "Tough"),
      };
    } catch (error) {
      console.error("[loadTopics] Error loading topics.json:", error);
      if (error instanceof Error) {
        console.error("[loadTopics] Error details:", {
          message: error.message,
          stack: error.stack,
        });
      }
      topicsCache = {
        Easy: [],
        Intermediate: [],
        Hard: [],
        Tough: [],
      };
    }
  } else {
    console.log(
      `[loadTopics] Using cached topics (Easy=${topicsCache.Easy.length}, Intermediate=${topicsCache.Intermediate.length}, Hard=${topicsCache.Hard.length}, Tough=${topicsCache.Tough.length})`
    );
  }
  return topicsCache;
}

/**
 * Initialize data on module load
 * Note: Errors during initialization are logged but don't prevent module loading
 */
try {
  loadContent();
  loadTopics();
} catch (error) {
  console.error(
    "[server-data] Error during module initialization:",
    error instanceof Error ? error.message : error
  );
}

/**
 * Get all content items
 */
export function getAllContent(): ContentItem[] {
  return loadContent();
}

/**
 * Get content by ID
 */
export function getContentById(id: string): ContentItem | null {
  const allContent = getAllContent();
  return allContent.find((item) => item.id === id) || null;
}

/**
 * Get content by canonical link
 */
export function getContentByCanonicalLink(
  canonicalLink: string
): ContentItem | null {
  const allContent = getAllContent();
  const result = allContent.find(
    (item) => item.canonicalLink === canonicalLink
  );

  return result || null;
}

/**
 * Get content by difficulty, section, and pattern slug
 */
export function getContentByPath(
  difficulty: string,
  sectionSlug: string,
  patternSlug: string
): ContentItem | null {
  const normalizedDifficulty = difficulty.toLowerCase();
  const canonicalLink = `/${normalizedDifficulty}/${sectionSlug}/${patternSlug}`;
  return getContentByCanonicalLink(canonicalLink);
}

/**
 * Get content by difficulty, sectionName, and topic (returns first match)
 */
export function getContentByParams(
  difficulty: string,
  sectionName: string,
  topic: string
): ContentItem | null {
  const allContent = getAllContent();

  // Normalize difficulty for case-insensitive comparison
  const normalizedDifficulty = difficulty.trim();

  // Find first matching content item
  const match = allContent.find((item) => {
    const difficultyMatch =
      item.difficulty.toLowerCase() === normalizedDifficulty.toLowerCase();
    const sectionMatch = item.sectionName === sectionName;
    const topicMatch =
      item.topicName.toLowerCase() === topic.toLowerCase() ||
      item.pattern.toLowerCase() === topic.toLowerCase();

    return difficultyMatch && sectionMatch && topicMatch;
  });

  return match || null;
}

/**
 * Get all topics for navigation (previous/next)
 */
export function getAllTopicsForNavigation(): Array<{
  pattern: string;
  difficulty: string;
  topicId: string;
  canonicalLink: string;
  title: string;
}> {
  const allContent = getAllContent();
  return allContent.map((item) => ({
    pattern: item.pattern,
    difficulty: item.difficulty,
    topicId: item.id,
    canonicalLink: item.canonicalLink,
    title: item.topicName,
  }));
}

/**
 * Get next and previous topics for navigation
 */
export function getAdjacentTopicsByCanonicalLink(canonicalLink: string) {
  const allTopics = getAllTopicsForNavigation();
  const currentIndex = allTopics.findIndex(
    (t) => t.canonicalLink === canonicalLink
  );

  if (currentIndex === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: currentIndex > 0 ? allTopics[currentIndex - 1] : null,
    next:
      currentIndex < allTopics.length - 1 ? allTopics[currentIndex + 1] : null,
  };
}

/**
 * Get topics by difficulty
 */
export function getTopicsByDifficulty(): IDifficltyTopicMap {
  return loadTopics();
}

/**
 * Get topics grouped by difficulty and section
 */
export function getTopicsByDifficultyAndSection(): Map<
  string,
  Map<string, Topic[]>
> {
  const topics = loadTopics();
  const grouped = new Map<string, Map<string, Topic[]>>();

  Object.entries(topics).forEach(
    ([difficulty, topicList]: [string, Topic[]]) => {
      const sectionsMap = new Map<string, Topic[]>();

      topicList.forEach((topic) => {
        if (!sectionsMap.has(topic.sectionName)) {
          sectionsMap.set(topic.sectionName, []);
        }
        sectionsMap.get(topic.sectionName)!.push(topic);
      });

      grouped.set(difficulty, sectionsMap);
    }
  );

  return grouped;
}

/**
 * Verification function to check if content is loaded properly
 * Call this to debug content loading issues
 */
export function verifyContentLoad(): {
  loaded: boolean;
  count: number;
  sample?: ContentItem;
  errors: string[];
} {
  const errors: string[] = [];
  const allContent = getAllContent();

  if (allContent.length === 0) {
    errors.push("No content items loaded");
  }

  // Check for required fields
  allContent.forEach((item, index) => {
    if (!item.id) errors.push(`Item ${index} missing id`);
    if (!item.canonicalLink) errors.push(`Item ${index} missing canonicalLink`);
    if (!item.topicName) errors.push(`Item ${index} missing topicName`);
    if (!item.tabs) errors.push(`Item ${index} missing tabs`);
  });

  return {
    loaded: allContent.length > 0 && errors.length === 0,
    count: allContent.length,
    sample: allContent[0],
    errors,
  };
}
