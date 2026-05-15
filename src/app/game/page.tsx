"use client";

import { useState } from "react";
import StoryBox from "@/components/StoryBox";
import ChoiceButtons from "@/components/ChoiceButtons";
import { generateStory } from "@/lib/engine";

export default function GamePage() {
  const [story, setStory] = useState(
    "🌑 You wake up in a shattered world where reality is unstable..."
  );

  const [choices, setChoices] = useState([
    "Walk forward",
    "Look around",
    "Call out",
  ]);

  const [loading, setLoading] = useState(false);

  const handleChoice = async (choice: string) => {
    setLoading(true);

    const result = await generateStory(choice);

    setStory(result.story);
    setChoices(result.choices);

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      
      <div className="max-w-3xl mx-auto">
        
        <StoryBox story={loading ? "⏳ Reality is shifting..." : story} />

        <ChoiceButtons choices={choices} onSelect={handleChoice} />

      </div>

    </div>
  );
}