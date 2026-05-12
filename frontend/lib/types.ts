export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  gender: string;
  colors: string[];
  sizes: string[];
  images: string[];
  style_tags: string[];
  occasion_tags: string[];
  features: string[];
  materials: string[];
  stock: number;
  rating: number;
  review_count: number;
}

export interface Message {
  role: "user" | "assistant";
  content: string;
}

export interface ProductResult {
  id: number;
  name: string;
  price: number;
  image: string;
  match_percentage: number;
  why_it_matches: string;
}

export interface ExtractedFilters {
  budget_max: number | null;
  style: string | null;
  occasion: string | null;
  color: string | null;
  size: string | null;
  category: string | null;
}

export interface ChatResponse {
  reply: string;
  products_found: ProductResult[];
  extracted_filters: ExtractedFilters;
  follow_up: string;
  error: boolean;
}

export interface ChatRequest {
  message: string;
  conversation_history: Message[];
}
