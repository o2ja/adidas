import type { ProductResult } from "@/lib/types";
import ProductSuggestion from "./ProductSuggestion";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  products?: ProductResult[];
}

export default function ChatMessage({ role, content, products }: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}>
      <div className={`max-w-[85%] ${isUser ? "order-1" : "order-1"}`}>
        <div
          className={`px-4 py-2.5 text-sm leading-relaxed ${
            isUser
              ? "bg-adidas-black text-white rounded-2xl rounded-br-sm"
              : "bg-adidas-gray-100 text-adidas-black rounded-2xl rounded-bl-sm"
          }`}
        >
          {content}
        </div>
        {products && products.length > 0 && (
          <div className="mt-2 space-y-2">
            {products.map((p) => (
              <ProductSuggestion key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
