"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import FilterBar from "@/components/products/FilterBar";
import ProductGrid from "@/components/products/ProductGrid";
import { useProductStore } from "@/store/productStore";

export default function ProductsContent() {
  const searchParams = useSearchParams();
  const { products, loading, error, setFilters, loadProducts } = useProductStore();

  useEffect(() => {
    const cat = searchParams.get("category");
    const gen = searchParams.get("gender");
    setFilters({ 
      category: cat, 
      gender: gen 
    });
    loadProducts();
  }, [searchParams, setFilters, loadProducts]);

  return (
    <div className="flex gap-8">
      <FilterBar />
      <div className="flex-1 min-w-0">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6 text-sm">
            {error}
          </div>
        )}
        <ProductGrid products={products} loading={loading} />
      </div>
    </div>
  );
}
