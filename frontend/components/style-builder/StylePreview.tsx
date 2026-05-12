import type { ProductResult } from "@/lib/types";
import { getPlaceholderImage } from "@/lib/constants";

interface StylePreviewProps {
  items: ProductResult[];
  reply: string;
  followUp: string;
  onReset: () => void;
  onSave?: () => void;
  onShare?: () => void;
}

const LAYER_ICONS: Record<string, string> = {
  Shoes: "👟",
  Bottom: "👖",
  Top: "👕",
  Accessory: "👜",
};

export default function StylePreview({
  items,
  reply,
  followUp,
  onReset,
  onSave,
  onShare,
}: StylePreviewProps) {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-adidas-gray-200 p-6 md:p-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-adidas text-2xl">Your Outfit</h3>
          <span className="text-sm text-adidas-gray-400">
            {items.length} {items.length === 1 ? "item" : "items"}
          </span>
        </div>

        {reply && (
          <p className="text-sm text-adidas-gray-400 leading-relaxed mb-6">{reply}</p>
        )}

        <div className="space-y-3">
          {items.map((item, i) => {
            const layer = Object.keys(LAYER_ICONS)[i] || "Item";
            const icon = LAYER_ICONS[layer] || "•";
            return (
              <div
                key={item.id}
                className="flex items-center gap-4 p-3 rounded-xl border border-adidas-gray-200 hover:border-adidas-gray-400 transition-colors"
              >
                <div className="w-14 h-14 shrink-0 rounded-lg overflow-hidden bg-adidas-gray-100 flex items-center justify-center text-xl">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{icon}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.name}</p>
                  <p className="text-xs text-adidas-gray-400">{item.why_it_matches}</p>
                </div>
                <span className="text-sm font-semibold shrink-0">
                  ${item.price.toFixed(2)}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-4 border-t border-adidas-gray-200 flex items-center justify-between">
          <span className="text-sm font-semibold">Total</span>
          <span className="text-xl font-bold">${total.toFixed(2)}</span>
        </div>
      </div>

      {followUp && (
        <div className="bg-adidas-gray-100 rounded-xl p-4">
          <p className="text-sm text-adidas-gray-500">{followUp}</p>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          onClick={onReset}
          className="px-6 py-2.5 border border-adidas-gray-300 rounded-lg text-sm font-medium hover:bg-adidas-gray-100 transition-colors"
        >
          Start Over
        </button>
        <button
          onClick={onSave}
          className="px-6 py-2.5 bg-adidas-black text-white rounded-lg text-sm font-semibold hover:bg-adidas-gray-600 transition-colors"
        >
          Save Outfit
        </button>
        <button
          onClick={onShare}
          className="px-6 py-2.5 bg-adidas-white text-black border border-adidas-gray-300 rounded-lg text-sm font-semibold hover:bg-adidas-gray-100 transition-colors"
        >
          Share
        </button>
      </div>
    </div>
  );
}
