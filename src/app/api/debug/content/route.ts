import { NextResponse } from "next/server";
import { verifyContentLoad, getAllContent } from "@/app/api/server-data";

/**
 * GET /api/debug/content
 * Debug endpoint to verify content loading
 */
export async function GET() {
  try {
    const verification = verifyContentLoad();
    const allContent = getAllContent();

    return NextResponse.json({
      verification,
      stats: {
        totalItems: allContent.length,
        sampleCanonicalLinks: allContent
          .slice(0, 10)
          .map((item) => item.canonicalLink),
        difficulties: [...new Set(allContent.map((item) => item.difficulty))],
        sections: [...new Set(allContent.map((item) => item.sectionName))],
      },
    });
  } catch (error) {
    console.error("[debug/content] Error:", error);
    return NextResponse.json(
      {
        error: "Failed to verify content",
        message: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
