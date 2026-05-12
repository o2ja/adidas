"use client";

import { useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import ChatHeader from "./ChatHeader";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";
import QuickActions from "./QuickActions";
import ErrorBanner from "./ErrorBanner";

export default function ChatWidget() {
  const {
    messages,
    isOpen,
    isLoading,
    error,
    toggleChat,
    clearError,
    sendMessage,
    addMessage,
  } = useChatStore();

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = (text: string) => {
    sendMessage(text);
  };

  const handleQuickAction = (text: string) => {
    sendMessage(text);
  };

  return (
    <>
      <button
        onClick={toggleChat}
        className="fixed bottom-5 right-5 z-[9999] bg-adidas-black text-white p-4 rounded-full shadow-xl hover:bg-adidas-gray-600 transition-colors"
      >
        <MessageCircle size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-20 right-5 z-[9999] w-[380px] h-[600px] bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.3)] flex flex-col overflow-hidden"
          >
            <ChatHeader onClose={toggleChat} />

            <div className="flex-1 overflow-y-auto p-4">
              {messages.map((msg, i) => (
                <ChatMessage
                  key={i}
                  role={msg.role}
                  content={msg.content}
                  products={msg.products}
                />
              ))}

              {isLoading && <TypingIndicator />}

              {error && (
                <ErrorBanner message={error} onRetry={() => clearError()} />
              )}

              <div ref={messagesEndRef} />
            </div>

            <QuickActions onSelect={handleQuickAction} disabled={isLoading} />
            <ChatInput onSend={handleSend} disabled={isLoading} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
