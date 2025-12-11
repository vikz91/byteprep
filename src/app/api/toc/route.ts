import { NextResponse } from "next/server";
import {
  getTopicsByDifficulty,
  getTopicsByDifficultyAndSection,
  IDifficltyTopicMap,
} from "@/app/api/server-data";
import { Topic } from "@/types/topic";

/**
 * GET /api/toc
 * Returns topics based on query parameters:
 * - No params: Returns all topics grouped by difficulty
 * - ?difficulty=Easy: Returns topics for that difficulty
 * - ?difficulty=Easy&section=Arrays & Hashing: Returns topics for that difficulty and section
 */
/**
 * Find difficulty key case-insensitively
 */
function findDifficultyKey(
  topicsByDifficulty: IDifficltyTopicMap,
  difficulty: string
): keyof IDifficltyTopicMap | null {
  const keys = Object.keys(topicsByDifficulty) as Array<
    keyof IDifficltyTopicMap
  >;
  return (
    keys.find((key) => key.toLowerCase() === difficulty.toLowerCase()) || null
  );
}

/**
 * Find section name case-insensitively in a Map
 */
function findSectionKey(
  sectionMap: Map<string, Topic[]>,
  section: string
): string | null {
  for (const [key] of sectionMap.entries()) {
    if (key.toLowerCase() === section.toLowerCase()) {
      return key;
    }
  }
  return null;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const difficultyParam = searchParams.get("difficulty");
    const sectionParam = searchParams.get("section");

    // If both difficulty and section are provided
    if (difficultyParam && sectionParam) {
      const grouped = getTopicsByDifficultyAndSection();
      const topicsByDifficulty = getTopicsByDifficulty();
      const difficultyKey = findDifficultyKey(
        topicsByDifficulty,
        difficultyParam
      );

      if (!difficultyKey) {
        return NextResponse.json(
          {
            success: false,
            error: `Difficulty "${difficultyParam}" not found`,
          },
          { status: 404 }
        );
      }

      const difficultyMap = grouped.get(difficultyKey);
      if (!difficultyMap) {
        return NextResponse.json(
          {
            success: false,
            error: `Difficulty "${difficultyParam}" not found`,
          },
          { status: 404 }
        );
      }

      const sectionKey = findSectionKey(difficultyMap, sectionParam);
      if (!sectionKey) {
        return NextResponse.json(
          {
            success: false,
            error: `Section "${sectionParam}" not found for difficulty "${difficultyParam}"`,
          },
          { status: 404 }
        );
      }

      const topics = difficultyMap.get(sectionKey);
      if (!topics) {
        return NextResponse.json(
          {
            success: false,
            error: `Section "${sectionParam}" not found for difficulty "${difficultyParam}"`,
          },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        difficulty: difficultyKey,
        section: sectionKey,
        count: topics.length,
        topics: topics.map((topic: Topic) => ({
          id: topic.id,
          pattern: topic.pattern,
          difficulty: topic.difficulty,
          topicName: topic.topicName,
          canonicalLink: topic.canonicalLink,
          sectionName: topic.sectionName,
          level: topic.level,
          tags: topic.tags,
        })),
      });
    }

    // If only difficulty is provided
    if (difficultyParam) {
      const topicsByDifficulty: IDifficltyTopicMap = getTopicsByDifficulty();
      const difficultyKey = findDifficultyKey(
        topicsByDifficulty,
        difficultyParam
      );

      if (!difficultyKey) {
        return NextResponse.json(
          {
            success: false,
            error: `Difficulty "${difficultyParam}" not found`,
          },
          { status: 404 }
        );
      }

      const topics = topicsByDifficulty[difficultyKey];

      return NextResponse.json({
        success: true,
        difficulty: difficultyKey,
        count: topics.length,
        topics: topics.map((topic: Topic) => ({
          id: topic.id,
          pattern: topic.pattern,
          difficulty: topic.difficulty,
          topicName: topic.topicName,
          canonicalLink: topic.canonicalLink,
          sectionName: topic.sectionName,
          level: topic.level,
          tags: topic.tags,
        })),
      });
    }

    // No query params - return all topics grouped by difficulty
    const topicsByDifficulty: IDifficltyTopicMap = getTopicsByDifficulty();
    const allTopics = Object.values(topicsByDifficulty).flat();

    return NextResponse.json({
      success: true,
      count: allTopics.length,
      topics: allTopics.map((topic) => ({
        id: topic.id,
        pattern: topic.pattern,
        difficulty: topic.difficulty,
        topicName: topic.topicName,
        canonicalLink: topic.canonicalLink,
        sectionName: topic.sectionName,
        level: topic.level,
        tags: topic.tags,
      })),
      grouped: Object.entries(topicsByDifficulty).reduce(
        (acc, [difficulty, topics]: [string, Topic[]]) => {
          acc[difficulty] = topics.map((topic: Topic) => ({
            id: topic.id,
            pattern: topic.pattern,
            difficulty: topic.difficulty,
            topicName: topic.topicName,
            canonicalLink: topic.canonicalLink,
            sectionName: topic.sectionName,
            level: topic.level,
            tags: topic.tags,
          }));
          return acc;
        },
        {} as Record<string, Array<Omit<Topic, "tags"> & { tags: string[] }>>
      ),
    });
  } catch (error) {
    console.error("Error fetching TOC:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch table of contents" },
      { status: 500 }
    );
  }
}
