const stories = [
  "A broken kingdom rises from ashes of time...",
  "A shadow entity starts following your thoughts...",
  "You discover a portal inside your reflection...",
  "Time collapses and resets around you...",
  "A forbidden knowledge enters your mind...",
];

const consequences = [
  "⚠️ Reality instability increased...",
  "🧠 You feel your memory shifting...",
  "🔥 A hidden power awakens...",
  "💀 Danger level critical...",
  "✨ A new path unlocks...",
];

const choiceSets = [
  ["Enter the portal", "Destroy it", "Study it"],
  ["Run away", "Face it", "Hide"],
  ["Speak", "Stay silent", "Move forward"],
  ["Trust it", "Reject it", "Observe"],
];

export async function generateStory(choice: string) {
  await new Promise((r) => setTimeout(r, 900));

  const story =
    stories[Math.floor(Math.random() * stories.length)];

  const consequence =
    consequences[Math.floor(Math.random() * consequences.length)];

  const choices =
    choiceSets[Math.floor(Math.random() * choiceSets.length)];

  return {
    story: `
${story}

👉 You chose: ${choice}

${consequence}
    `,
    choices,
  };
}