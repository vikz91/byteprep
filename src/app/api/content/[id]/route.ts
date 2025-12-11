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
 * Returns content by ID or canonical link
 */
export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;

    // Try to get by ID first
    let content = getContentById(id);

    // If not found, try as canonical link
    if (!content && id.startsWith("/")) {
      content = getContentByCanonicalLink(id);
    }

    if (!content) {
      return NextResponse.json(
        { success: false, error: "Content not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      content,
    });
  } catch (error) {
    console.error("Error fetching content:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch content" },
      { status: 500 }
    );
  }
}
