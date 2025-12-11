import { NextResponse } from "next/server";
import {
  getContentById,
  getContentByCanonicalLink,
} from "@/app/api/server-data";

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

/**
 * GET /api/content/[id]
 *
 * Returns content by ID or canonical link.
 * The [id] parameter can be:
 * - A content ID (e.g., "123")
 * - A canonical link (e.g., "/easy/arrays-hashing/two-sum-pattern")
 *
 * @param params - Route parameters containing the id
 * @returns JSON response with content or error
 */
export async function GET(_request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;

    // Validate input
    if (!id || typeof id !== "string" || id.trim().length === 0) {
      return NextResponse.json(
        { error: "Invalid content identifier" },
        { status: 400 }
      );
    }

    const trimmedId = id.trim();
    let content = null;

    // Try to get by ID first (if it doesn't look like a path)
    if (!trimmedId.startsWith("/")) {
      content = getContentById(trimmedId);
    }

    // If not found, try as canonical link
    if (!content) {
      // Normalize canonical link: ensure it starts with /
      const canonicalLink = trimmedId.startsWith("/")
        ? trimmedId
        : `/${trimmedId}`;
      content = getContentByCanonicalLink(canonicalLink);
    }

    if (!content) {
      return NextResponse.json({ error: "Content not found" }, { status: 404 });
    }

    return NextResponse.json(content, { status: 200 });
  } catch (error) {
    console.error("Error fetching content:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
