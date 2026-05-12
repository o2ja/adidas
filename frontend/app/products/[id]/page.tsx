"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ColorSwatch from "@/components/products/ColorSwatch";
import type { Product } from "@/lib/types";
import { fetchProduct } from "@/lib/api";
import { getPlaceholderImage, ALL_SIZES } from "@/lib/constants";
import { ChevronLeft, ShoppingBag } from "lucide-react";

export default function ProductDetailPage() {
  const params = useParams();
  const id = Number(params.id);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    if (!id) return;
    fetchProduct(id)
      .then(setProduct)
      .catch(() => setError("Product not found"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <>
        <Header />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="aspect-square bg-adidas-gray-200 rounded-lg" />
            <div className="space-y-4">
              <div className="h-8 bg-adidas-gray-200 rounded w-3/4" />
              <div className="h-6 bg-adidas-gray-200 rounded w-1/4" />
              <div className="h-20 bg-adidas-gray-200 rounded" />
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Header />
        <main className="max-w-7xl mx-auto px-4 py-16 text-center">
          <p className="text-adidas-gray-400 text-lg">{error || "Product not found"}</p>
          <Link href="/products" className="mt-4 inline-block text-sm underline">
            Back to products
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-1 text-sm text-adidas-gray-400 hover:text-black mb-6"
        >
          <ChevronLeft size={16} />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="aspect-square rounded-lg overflow-hidden bg-adidas-gray-200">
              <img
                src={getPlaceholderImage(product.name)}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.slice(1).map((img, i) => (
                <div
                  key={i}
                  className="w-20 h-20 shrink-0 rounded-md overflow-hidden bg-adidas-gray-200"
                >
                  <img src={img} alt={`${product.name} ${i + 2}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h1 className="font-adidas text-3xl md:text-4xl">{product.name}</h1>
            <p className="text-2xl font-bold mt-2">${product.price.toFixed(2)}</p>

            <div className="flex items-center gap-2 mt-2 text-sm text-adidas-gray-400">
              <span className="text-yellow-500">★</span>
              <span>{product.rating}</span>
              <span>({product.review_count} reviews)</span>
              <span className="capitalize ml-2">{product.category}</span>
            </div>

            <p className="mt-6 text-adidas-gray-400 leading-relaxed">{product.description}</p>

            <div className="mt-8">
              <h3 className="text-xs font-semibold uppercase tracking-wide mb-2">Color</h3>
              <div className="flex gap-2">
                {product.colors.map((c, i) => (
                  <ColorSwatch
                    key={c}
                    color={c}
                    selected={selectedColor === i}
                    onClick={() => setSelectedColor(i)}
                  />
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wide mb-2">Size</h3>
              <div className="flex flex-wrap gap-2">
                {ALL_SIZES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 text-sm border rounded transition-colors ${
                      selectedSize === s
                        ? "bg-adidas-black text-white border-adidas-black"
                        : "border-adidas-gray-300 hover:border-adidas-black"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button className="mt-8 w-full bg-adidas-black text-white py-3 font-semibold text-sm uppercase tracking-wide hover:bg-adidas-gray-600 transition-colors flex items-center justify-center gap-2">
              <ShoppingBag size={18} />
              Add to Cart
            </button>

            <div className="mt-8">
              <h3 className="text-xs font-semibold uppercase tracking-wide mb-2">Features</h3>
              <ul className="list-disc list-inside text-sm text-adidas-gray-400 space-y-1">
                {product.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>

            {product.style_tags.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-semibold uppercase tracking-wide mb-2">Style Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {product.style_tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/products?style_tag=${tag}`}
                      className="text-xs px-3 py-1 rounded-full border border-adidas-gray-300 hover:border-adidas-black transition-colors"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
