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
    <div className="min-h-screen flex flex-col bg-background overflow-hidden pb-16">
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
  );
}
