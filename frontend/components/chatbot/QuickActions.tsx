interface QuickActionsProps {
  onSelect: (text: string) => void;
  disabled?: boolean;
}

const ACTIONS = [
  { label: "🏃 Running", text: "I need running shoes for road running" },
  { label: "🏋 Gym", text: "Looking for training shoes for the gym" },
  { label: "🛹 Street", text: "Show me streetwear style sneakers" },
  { label: "👟 Casual", text: "What do you have for casual everyday wear?" },
];

export default function QuickActions({ onSelect, disabled }: QuickActionsProps) {
  return (
    <div className="flex flex-wrap gap-2 px-4 pb-2">
      {ACTIONS.map((action) => (
        <button
          key={action.text}
          onClick={() => onSelect(action.text)}
          disabled={disabled}
          className="text-xs px-3 py-1.5 rounded-full border border-adidas-gray-300 hover:border-adidas-black hover:bg-adidas-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {action.label}
        </button>
      ))}
    </div>
  );
}
