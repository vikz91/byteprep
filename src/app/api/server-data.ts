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
  if (!contentCache) {
    try {
      const filePath = join(process.cwd(), "data", "content.ndjson");
      const fileContent = readFileSync(filePath, "utf-8");
      const lines = fileContent.split("\n").filter((line) => line.trim());

      contentCache = lines.map((line, index) => {
        try {
          return JSON.parse(line) as ContentItem;
        } catch (error) {
          console.error(
            `Error parsing line ${index + 1} in content.ndjson:`,
            error
          );
          console.error(
            `Line ${index + 1} preview: ${line.substring(0, 100)}...`
          );
          throw error;
        }
      });

      console.log(`Loaded ${contentCache.length} content items`);
    } catch (error) {
      console.error("Error loading content.ndjson:", error);
      contentCache = [];
    }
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
 */
loadContent();
loadTopics();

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
  return (
    allContent.find((item) => item.canonicalLink === canonicalLink) || null
  );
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
