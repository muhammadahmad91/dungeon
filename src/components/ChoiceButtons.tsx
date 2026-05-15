export default function ChoiceButtons({
  choices,
  onSelect,
}: {
  choices: string[];
  onSelect: (c: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-3">
      {choices.map((c, i) => (
        <button
          key={i}
          onClick={() => onSelect(c)}
          className="p-4 bg-gray-900 border border-gray-700 rounded-xl hover:bg-blue-600 transition-all text-left"
        >
          ⚡ {c}
        </button>
      ))}
    </div>
  );
}