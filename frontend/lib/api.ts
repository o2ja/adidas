import type { Product, Message, ChatResponse, ChatRequest } from "@/lib/types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function fetchProducts(params?: {
  category?: string;
  gender?: string;
  min_price?: number;
  max_price?: number;
  style_tag?: string;
}): Promise<Product[]> {
  const url = new URL(`${API_BASE}/products`);
  if (params) {
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null) url.searchParams.set(key, String(val));
    });
  }
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function fetchProduct(id: number): Promise<Product> {
  const res = await fetch(`${API_BASE}/products/${id}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function sendChatMessage(
  message: string,
  history: Message[]
): Promise<ChatResponse> {
  try {
    const res = await fetch(`${API_BASE}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, conversation_history: history } satisfies ChatRequest),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    return await res.json();
  } catch {
    return {
      reply: "Sorry, I'm having trouble connecting. Please try again.",
      products_found: [],
      extracted_filters: { budget_max: null, style: null, occasion: null, color: null, size: null, category: null },
      follow_up: "",
      error: true,
    };
  }
}
