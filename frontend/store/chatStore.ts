import { create } from "zustand";
import type { Message, ChatResponse, ProductResult } from "@/lib/types";
import { sendChatMessage } from "@/lib/api";

interface ChatState {
  messages: (Message & { products?: ProductResult[] })[];
  isOpen: boolean;
  isLoading: boolean;
  error: string | null;
  conversationHistory: Message[];
  addMessage: (msg: Message & { products?: ProductResult[] }) => void;
  setLoading: (v: boolean) => void;
  setError: (err: string | null) => void;
  toggleChat: () => void;
  clearError: () => void;
  sendMessage: (text: string) => Promise<void>;
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [
    {
      role: "assistant",
      content: "Hey! I'm your Adidas shopping assistant. What are you looking for? 👟",
    },
  ],
  isOpen: false,
  isLoading: false,
  error: null,
  conversationHistory: [],

  addMessage: (msg) => {
    set((state) => ({
      messages: [...state.messages, msg],
    }));
  },

  setLoading: (v) => set({ isLoading: v }),
  setError: (err) => set({ error: err }),
  toggleChat: () => set((state) => ({ isOpen: !state.isOpen, error: null })),

  clearError: () => set({ error: null }),

  sendMessage: async (text: string) => {
    const { conversationHistory, addMessage, setLoading, setError } = get();
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: Message = { role: "user", content: trimmed };
    addMessage(userMsg);
    setLoading(true);
    setError(null);

    try {
      const response: ChatResponse = await sendChatMessage(trimmed, conversationHistory);
      setLoading(false);

      if (response.error) {
        setError(response.reply);
        return;
      }

      const botMsg: Message & { products?: ProductResult[] } = {
        role: "assistant",
        content: response.reply,
        products: response.products_found,
      };
      addMessage(botMsg);

      set((state) => ({
        conversationHistory: [
          ...state.conversationHistory,
          { role: "user", content: trimmed },
          { role: "assistant", content: response.reply },
        ],
      }));
    } catch {
      setLoading(false);
      setError("Something went wrong. Please try again.");
    }
  },
}));
