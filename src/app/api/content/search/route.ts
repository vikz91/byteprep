import { NextResponse } from "next/server";
import { getContentByParams } from "@/app/api/server-data";

/**
 * GET /api/content/search
 *
 * Returns content by difficulty, sectionName, and topic.
 * Returns the first matching entry.
 *
 * Query parameters:
 * - difficulty: The difficulty level (e.g., "Easy", "Intermediate")
 * - sectionName: The section name (e.g., "Arrays & Hashing")
 * - topic: The topic name or pattern name (case-insensitive)
 *
 * @param request - Request object containing query parameters
 * @returns JSON response with content or error
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const difficulty = searchParams.get("difficulty");
    const sectionName = searchParams.get("sectionName");
    const topic = searchParams.get("topic");

    // Validate required parameters
    if (!difficulty || !sectionName || !topic) {
      return NextResponse.json(
        {
          error: "Missing required parameters",
          required: ["difficulty", "sectionName", "topic"],
        },
        { status: 400 }
      );
    }

    // Trim whitespace from parameters
    const trimmedDifficulty = difficulty.trim();
    const trimmedSectionName = sectionName.trim();
    const trimmedTopic = topic.trim();

    // Validate non-empty after trimming
    if (!trimmedDifficulty || !trimmedSectionName || !trimmedTopic) {
      return NextResponse.json(
        { error: "Parameters cannot be empty" },
        { status: 400 }
      );
    }

    // Get content by parameters
    const content = getContentByParams(
      trimmedDifficulty,
      trimmedSectionName,
      trimmedTopic
    );

    if (!content) {
      return NextResponse.json(
        {
          error: "Content not found",
          searched: {
            difficulty: trimmedDifficulty,
            sectionName: trimmedSectionName,
            topic: trimmedTopic,
          },
        },
        { status: 404 }
      );
    }

    return NextResponse.json(content, { status: 200 });
  } catch (error) {
    console.error("Error searching content:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
