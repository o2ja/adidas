import type { ProductResult } from "@/lib/types";
import { getPlaceholderImage } from "@/lib/constants";

interface ProductSuggestionProps {
  product: ProductResult;
}

export default function ProductSuggestion({ product }: ProductSuggestionProps) {
  return (
    <div className="flex gap-3 p-3 bg-white border border-adidas-gray-200 rounded-xl">
      <div className="w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-adidas-gray-100">
        <img
          src={product.image || getPlaceholderImage(product.name)}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-sm">{product.name}</h4>
        <p className="text-adidas-gray-400 text-xs">${product.price.toFixed(2)}</p>
        <div className="flex items-center gap-1 mt-1">
          <span className="text-xs font-semibold text-green-600">{product.match_percentage}% match</span>
        </div>
        <p className="text-xs text-adidas-gray-400 mt-1 line-clamp-2">{product.why_it_matches}</p>
      </div>
    </div>
  );
}
