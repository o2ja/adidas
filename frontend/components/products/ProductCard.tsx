import Link from "next/link";
import type { Product } from "@/lib/types";
import { getPlaceholderImage } from "@/lib/constants";
import ColorSwatch from "./ColorSwatch";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="group">
      <div className="aspect-square overflow-hidden rounded-lg bg-adidas-gray-200 relative">
        <img
          src={getPlaceholderImage(product.name)}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.stock < 20 && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded">
            Low Stock
          </span>
        )}
      </div>
      <div className="mt-3 space-y-1">
        <h3 className="font-medium text-sm">{product.name}</h3>
        <p className="text-adidas-gray-400 text-xs capitalize">{product.category}</p>
        <p className="font-semibold">${product.price.toFixed(2)}</p>
        <div className="flex items-center gap-1 flex-wrap">
          {product.colors.slice(0, 4).map((c) => (
            <ColorSwatch key={c} color={c} />
          ))}
          {product.colors.length > 4 && (
            <span className="text-xs text-adidas-gray-400">+{product.colors.length - 4}</span>
          )}
        </div>
        <div className="flex items-center gap-1 text-sm text-adidas-gray-400">
          <span className="text-yellow-500">★</span>
          <span>{product.rating}</span>
          <span>({product.review_count})</span>
        </div>
      </div>
    </Link>
  );
}
