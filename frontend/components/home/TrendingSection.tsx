"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { fetchProducts } from "@/lib/api";
import { getPlaceholderImage } from "@/lib/constants";

export default function TrendingSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts({})
      .then((data) => setProducts(data.slice(0, 4)))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-16 md:py-24 bg-adidas-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-adidas text-3xl md:text-4xl text-center mb-12">
          Trending Now
        </h2>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="animate-pulse bg-adidas-gray-200 rounded-lg aspect-square" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group"
              >
                <div className="aspect-square overflow-hidden rounded-lg bg-adidas-gray-200">
                  <img
                    src={getPlaceholderImage(product.name)}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="mt-3">
                  <h3 className="font-medium text-sm">{product.name}</h3>
                  <p className="text-adidas-gray-400 text-sm">${product.price.toFixed(2)}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
        <div className="text-center mt-10">
          <Link
            href="/products"
            className="inline-block bg-adidas-black text-white px-8 py-3 font-semibold text-sm uppercase tracking-wide hover:bg-adidas-gray-600 transition-colors"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
