import { notFound } from "next/navigation";
import { TopicTabs } from "@/components/topic/TopicTabs";
import { BottomNavbar } from "@/components/navigation/BottomNavbar";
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

export default async function TopicPage({ params }: TopicPageProps) {
  const { difficulty, section, pattern } = await params;

  // Get content by path (uses canonical link format)
  const content = getContentByPath(difficulty, section, pattern);
  console.log({ content });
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
    <div className="h-screen flex flex-col bg-background overflow-hidden pb-16">
      {/* Header */}
      <header className="border-b p-4 bg-background shrink-0">
        <div className="max-w-2xl mx-auto">
          <div className="text-sm text-muted-foreground mb-1">
            {content.sectionName} • {content.difficulty}
          </div>
          <h1 className="text-xl font-bold">{content.topicName}</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden min-h-0">
        <div className="h-full max-w-2xl mx-auto">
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
  );
}
