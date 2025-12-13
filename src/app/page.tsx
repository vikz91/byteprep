import { getTopicsByDifficultyAndSection } from "@/app/api/server-data";
import { TopicTree } from "@/components/home/TopicTree";
import { Logo } from "@/components/ui/Logo";
import { HomeStructuredData } from "@/components/seo/HomeStructuredData";

const DIFFICULTY_ORDER = ["Easy", "Intermediate", "Hard", "Tough"];

export default async function Home() {
  // Server-side data fetching
  const topicsByDifficulty = getTopicsByDifficultyAndSection();

  return (
    <>
      <HomeStructuredData />
      <div className="min-h-screen bg-background p-4 pb-20 pt-1">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6 mt-4">
            <Logo size="lg" />
          </div>
          <TopicTree
            topicsByDifficulty={topicsByDifficulty}
            difficultyOrder={DIFFICULTY_ORDER}
          />
        </div>
      </div>
    </>
  );
}
