export default function StoryBox({ story }: { story: string }) {
  return (
    <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 p-6 rounded-2xl shadow-2xl mb-6 min-h-[220px]">
      <p className="text-gray-200 leading-relaxed whitespace-pre-line">
        {story}
      </p>
    </div>
  );
}