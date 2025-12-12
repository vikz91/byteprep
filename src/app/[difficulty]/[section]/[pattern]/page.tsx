import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { TopicTabs } from "@/components/topic/TopicTabs";
import { BottomNavbar } from "@/components/navigation/BottomNavbar";
import { LastVisitedTracker } from "@/components/topic/LastVisitedTracker";
import { StructuredData } from "@/components/seo/StructuredData";
import {
  getContentByPath,
  getAdjacentTopicsByCanonicalLink,
} from "@/app/api/server-data";

interface TopicPageProps {
  params: Promise<{
    difficulty: string;
    section: string;
    pattern: string;
  }>;
}

export async function generateMetadata({
  params,
}: TopicPageProps): Promise<Metadata> {
  const { difficulty, section, pattern } = await params;
  const content = getContentByPath(difficulty, section, pattern);

  if (!content) {
    return {
      title: "Topic Not Found",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://byteprep.dev";
  const url = `${siteUrl}${content.canonicalLink}`;
  const description =
    content.tabs.concept.summary || content.tabs.concept.intuition;
  const keywords = [
    content.topicName,
    content.pattern,
    content.difficulty,
    content.sectionName,
    ...content.tags,
    "DSA",
    "Data Structures",
    "Algorithms",
    "Coding Interview",
  ].join(", ");

  return {
    title: `${content.topicName} - ${content.difficulty} DSA Pattern`,
    description: description.substring(0, 160),
    keywords: keywords,
    openGraph: {
      title: `${content.topicName} | ${content.difficulty} DSA Pattern`,
      description: description.substring(0, 160),
      url: url,
      type: "article",
      publishedTime: new Date().toISOString(),
      authors: ["Abhishek Deb"],
      tags: content.tags,
      section: content.sectionName,
    },
    twitter: {
      card: "summary",
      title: `${content.topicName} - ${content.difficulty} DSA Pattern`,
      description: description.substring(0, 160),
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { difficulty, section, pattern } = await params;

  // Get content by path (uses canonical link format)
  const content = getContentByPath(difficulty, section, pattern);

  // If content not found, return 404
  if (!content) {
    notFound();
  }

  // Get adjacent topics for navigation
  const { previous, next } = getAdjacentTopicsByCanonicalLink(
    content.canonicalLink
  );

  // Transform navigation items to match BottomNavbar interface
  const previousNav = previous
    ? {
        pattern: previous.pattern,
        difficulty: previous.difficulty,
        topicId: previous.topicId,
        title: previous.title,
        canonicalLink: previous.canonicalLink,
      }
    : null;

  const nextNav = next
    ? {
        pattern: next.pattern,
        difficulty: next.difficulty,
        topicId: next.topicId,
        title: next.title,
        canonicalLink: next.canonicalLink,
      }
    : null;

  return (
    <>
      <StructuredData content={content} previous={previousNav} next={nextNav} />
      <div className="min-h-screen flex flex-col bg-background overflow-hidden pb-16">
        <LastVisitedTracker
          difficulty={content.difficulty}
          sectionName={content.sectionName}
          canonicalLink={content.canonicalLink}
        />
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/80 shrink-0 sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 py-4 md:py-5">
            <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground mb-2">
              <span className="font-medium">{content.sectionName}</span>
              <span>•</span>
              <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                {content.difficulty}
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-foreground leading-tight">
              {content.topicName}
            </h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-hidden min-h-0 bg-muted/20">
          <div className="h-full max-w-4xl mx-auto bg-background border-x">
            <TopicTabs tabs={content.tabs} />
          </div>
        </main>

        {/* Bottom Navigation Bar */}
        <BottomNavbar
          previous={previousNav}
          next={nextNav}
          currentTitle={content.topicName}
        />
      </div>
    </>
  );
}
