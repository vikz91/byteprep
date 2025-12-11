import { ContentItem } from "@/types/content";
import { readFileSync } from "fs";
import { join } from "path";

/**
 * Parse NDJSON content
 */
function parseNdjson(ndjson: string): ContentItem[] {
  return ndjson
    .trim()
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => JSON.parse(line) as ContentItem);
}

let cachedContent: ContentItem[] | null = null;

/**
 * Get all content items
 */
export function getAllContent(): ContentItem[] {
  if (!cachedContent) {
    try {
      const filePath = join(process.cwd(), "data", "content.ndjson");
      const fileContent = readFileSync(filePath, "utf-8");
      cachedContent = parseNdjson(fileContent);
    } catch (error) {
      console.error("Error reading content.ndjson:", error);
      // Return empty array if file can't be read
      return [];
    }
  }
  return cachedContent;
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
  // Normalize difficulty to lowercase to match canonicalLink format
  const normalizedDifficulty = difficulty.toLowerCase();
  const canonicalLink = `/${normalizedDifficulty}/${sectionSlug}/${patternSlug}`;

  // Debug logging
  console.log("Looking for content with canonicalLink:", canonicalLink);

  const content = getContentByCanonicalLink(canonicalLink);

  if (!content) {
    // Debug: log all available canonical links
    const allContent = getAllContent();
    console.log(
      "Available canonical links:",
      allContent.map((c) => c.canonicalLink)
    );
  }

  return content;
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
