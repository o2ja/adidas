"use client";

import { ReactNode } from "react";
import ChatWidget from "@/components/chatbot/ChatWidget";

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ChatWidget />
    </>
  );
}
