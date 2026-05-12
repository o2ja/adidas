"use client";

import { useState } from "react";
import { useProductStore } from "@/store/productStore";
import { CATEGORIES } from "@/lib/constants";
import { X } from "lucide-react";

const GENDERS = ["men", "women", "unisex", "kids"];
const PRICE_RANGES = [
  { label: "Under $100", min: 0, max: 100 },
  { label: "$100 – $150", min: 100, max: 150 },
  { label: "$150 – $200", min: 150, max: 200 },
  { label: "Over $200", min: 200, max: 9999 },
];
const STYLE_TAGS = ["sporty", "streetwear", "performance", "minimal", "retro", "classic", "bold"];

export default function FilterBar() {
  const { filters, setFilters, clearFilters, loadProducts } = useProductStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const apply = (updates: Partial<Parameters<typeof setFilters>[0]>) => {
    setFilters(updates);
    setTimeout(() => loadProducts(), 0);
  };

  const clear = () => {
    clearFilters();
    setTimeout(() => loadProducts(), 0);
  };

  const hasFilters = Object.values(filters).some((v) => v !== null);

  const content = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-sm uppercase tracking-wide">Filters</h3>
        {hasFilters && (
          <button onClick={clear} className="text-xs text-adidas-gray-400 hover:text-black underline">
            Clear all
          </button>
        )}
      </div>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wide mb-2">Category</h4>
        <div className="space-y-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => apply({ category: filters.category === cat.slug ? null : cat.slug })}
              className={`block w-full text-left text-sm px-2 py-1 rounded transition-colors ${
                filters.category === cat.slug ? "bg-adidas-black text-white" : "hover:bg-adidas-gray-100"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wide mb-2">Gender</h4>
        <div className="space-y-1">
          {GENDERS.map((g) => (
            <button
              key={g}
              onClick={() => apply({ gender: filters.gender === g ? null : g })}
              className={`block w-full text-left text-sm capitalize px-2 py-1 rounded transition-colors ${
                filters.gender === g ? "bg-adidas-black text-white" : "hover:bg-adidas-gray-100"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wide mb-2">Price</h4>
        <div className="space-y-1">
          {PRICE_RANGES.map((r) => {
            const active = filters.min_price === r.min && filters.max_price === r.max;
            return (
              <button
                key={r.label}
                onClick={() => apply(active ? { min_price: null, max_price: null } : { min_price: r.min, max_price: r.max })}
                className={`block w-full text-left text-sm px-2 py-1 rounded transition-colors ${
                  active ? "bg-adidas-black text-white" : "hover:bg-adidas-gray-100"
                }`}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wide mb-2">Style</h4>
        <div className="flex flex-wrap gap-2">
          {STYLE_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => apply({ style_tag: filters.style_tag === tag ? null : tag })}
              className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                filters.style_tag === tag
                  ? "bg-adidas-black text-white border-adidas-black"
                  : "border-adidas-gray-300 hover:border-adidas-black"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        className="lg:hidden flex items-center gap-2 text-sm font-medium mb-4"
        onClick={() => setMobileOpen(true)}
      >
        Filters {hasFilters && <span className="w-2 h-2 rounded-full bg-adidas-black" />}
      </button>

      <aside className="hidden lg:block w-56 shrink-0">{content}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-80 bg-white p-6 overflow-y-auto shadow-xl">
            <button
              className="absolute top-4 right-4 p-1 hover:bg-adidas-gray-100 rounded"
              onClick={() => setMobileOpen(false)}
            >
              <X size={20} />
            </button>
            {content}
          </div>
        </div>
      )}
    </>
  );
}
