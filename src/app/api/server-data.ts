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
      console.log(`[loadContent] Attempting to load from: ${filePath}`);

      const fileContent = readFileSync(filePath, "utf-8");
      console.log({ fileContent });
      console.log(
        `[loadContent] File read successfully, size: ${fileContent.length} bytes`
      );

      const lines = fileContent.split("\n").filter((line) => line.trim());
      console.log(`[loadContent] Found ${lines.length} non-empty lines`);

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

      // Log sample of loaded content for verification
      if (contentCache.length > 0) {
        const sample = contentCache[0];
        console.log(`[loadContent] Sample content item:`, {
          id: sample.id,
          pattern: sample.pattern,
          difficulty: sample.difficulty,
          canonicalLink: sample.canonicalLink,
          sectionName: sample.sectionName,
        });
      } else {
        console.error(
          "[loadContent] ERROR: Parsed 0 items from file! Check file format."
        );
      }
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
      const dataDir = join(process.cwd(), "data", "topics");
      topicsCache = {
        Easy: JSON.parse(
          readFileSync(join(dataDir, "easy.json"), "utf-8")
        ) as Topic[],
        Intermediate: JSON.parse(
          readFileSync(join(dataDir, "intermediate.json"), "utf-8")
        ) as Topic[],
        Hard: JSON.parse(
          readFileSync(join(dataDir, "hard.json"), "utf-8")
        ) as Topic[],
        Tough: JSON.parse(
          readFileSync(join(dataDir, "tough.json"), "utf-8")
        ) as Topic[],
      };
      console.log("Loaded topics from all difficulty files");
    } catch (error) {
      console.error("Error loading topics:", error);
      topicsCache = {
        Easy: [],
        Intermediate: [],
        Hard: [],
        Tough: [],
      };
    }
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
  console.log(
    `[getContentByCanonicalLink] Searching for: ${canonicalLink}, Total items: ${allContent.length}`
  );

  const result = allContent.find(
    (item) => item.canonicalLink === canonicalLink
  );

  if (!result) {
    console.log(`[getContentByCanonicalLink] Not found: ${canonicalLink}`);
    // Log first few canonical links for debugging
    if (allContent.length > 0) {
      console.log(
        `[getContentByCanonicalLink] Sample available links:`,
        allContent.slice(0, 5).map((item) => item.canonicalLink)
      );
    }
  } else {
    console.log(
      `[getContentByCanonicalLink] Found: ${result.topicName} (${result.id})`
    );
  }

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
  console.log(
    `[getContentByPath] Input: difficulty="${difficulty}", section="${sectionSlug}", pattern="${patternSlug}"`
  );
  console.log(`[getContentByPath] Constructed canonicalLink: ${canonicalLink}`);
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
