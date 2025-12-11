import { Topic } from "@/types/topic";
import {
  getTopicsByDifficulty,
  getTopicsByDifficultyAndSection as getTopicsByDifficultyAndSectionFromServer,
} from "@/app/api/server-data";

/**
 * Get all topics grouped by difficulty, then by section, then by pattern
 */
export function getTopicsByDifficultyAndSection(): Map<
  string,
  Map<string, Topic[]>
> {
  return getTopicsByDifficultyAndSectionFromServer();
}

/**
 * Re-export from server-data for convenience
 */
export { getTopicsByDifficulty } from "@/app/api/server-data";

/**
 * Get all topics
 */
export function getAllTopics(): Topic[] {
  const topics = getTopicsByDifficulty();
  return Object.values(topics).flat();
}

/**
 * Get a topic by ID
 */
export function getTopicById(id: string): Topic | null {
  const allTopics = getAllTopics();
  return allTopics.find((topic) => topic.id === id) || null;
}

/**
 * Get difficulty order for display
 */
export function getDifficultyOrder(): string[] {
  return ["Easy", "Intermediate", "Hard", "Tough"];
}
