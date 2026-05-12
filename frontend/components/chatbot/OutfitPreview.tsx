import type { ProductResult } from "@/lib/types";
import { getPlaceholderImage } from "@/lib/constants";

interface OutfitPreviewProps {
  items: ProductResult[];
}

export default function OutfitPreview({ items }: OutfitPreviewProps) {
  if (items.length === 0) return null;

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="mt-3 p-3 bg-adidas-gray-100 rounded-xl">
      <h4 className="text-xs font-semibold uppercase tracking-wide mb-2">Outfit Preview</h4>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-2">
            <div className="w-10 h-10 shrink-0 rounded-lg overflow-hidden bg-adidas-gray-200">
              <img
                src={item.image || getPlaceholderImage(item.name)}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">{item.name}</p>
              <p className="text-xs text-adidas-gray-400">${item.price.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 pt-2 border-t border-adidas-gray-200 flex justify-between text-xs font-semibold">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
    </div>
  );
}
