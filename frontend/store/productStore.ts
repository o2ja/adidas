import { create } from "zustand";
import type { Product } from "@/lib/types";
import { fetchProducts } from "@/lib/api";

export interface ProductFilters {
  category: string | null;
  gender: string | null;
  min_price: number | null;
  max_price: number | null;
  style_tag: string | null;
}

interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
  filters: ProductFilters;
  setFilters: (filters: Partial<ProductFilters>) => void;
  clearFilters: () => void;
  loadProducts: () => Promise<void>;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  loading: false,
  error: null,
  filters: {
    category: null,
    gender: null,
    min_price: null,
    max_price: null,
    style_tag: null,
  },

  setFilters: (filters) => {
    set((state) => ({
      filters: { ...state.filters, ...filters },
    }));
  },

  clearFilters: () => {
    set({
      filters: { category: null, gender: null, min_price: null, max_price: null, style_tag: null },
    });
  },

  loadProducts: async () => {
    set({ loading: true, error: null });
    try {
      const { filters } = get();
      const params: Record<string, string | number> = {};
      if (filters.category) params.category = filters.category;
      if (filters.gender) params.gender = filters.gender;
      if (filters.min_price !== null) params.min_price = filters.min_price;
      if (filters.max_price !== null) params.max_price = filters.max_price;
      if (filters.style_tag) params.style_tag = filters.style_tag;

      const products = await fetchProducts(params);
      set({ products, loading: false });
    } catch {
      set({ error: "Failed to load products", loading: false });
    }
  },
}));
