import Link from "next/link";
import { getTopicsByDifficultyAndSection } from "@/app/api/server-data";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";
import { TopicTree } from "@/components/home/TopicTree";

const DIFFICULTY_ORDER = ["Easy", "Intermediate", "Hard", "Tough"];

export default function Home() {
  // Server-side data fetching
  const topicsByDifficulty = getTopicsByDifficultyAndSection();

  return (
    <div className="min-h-screen bg-background p-4 pb-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 mt-8">
          <h1 className="text-4xl font-bold mb-2">bytePrep</h1>
          <p className="text-muted-foreground text-lg">
            Learn Data Structures & Algorithms in byte-sized screens
          </p>
        </div>

        <TopicTree
          topicsByDifficulty={topicsByDifficulty}
          difficultyOrder={DIFFICULTY_ORDER}
        />
      </div>
    </div>
  );
}
