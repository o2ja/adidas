import { X } from "lucide-react";

interface ChatHeaderProps {
  onClose: () => void;
}

export default function ChatHeader({ onClose }: ChatHeaderProps) {
  return (
    <div className="bg-adidas-black text-white px-4 py-3 rounded-t-2xl flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-400" />
        <div>
          <p className="text-sm font-semibold">adiBot - Style Assistant</p>
          <p className="text-xs text-adidas-gray-400">Online now</p>
        </div>
      </div>
      <button
        onClick={onClose}
        className="p-1 hover:bg-adidas-gray-600 rounded-full transition-colors"
      >
        <X size={18} />
      </button>
    </div>
  );
}
