import type { Metadata } from "next";
import "./globals.css";
import ChatWidget from "@/components/chatbot/ChatWidget";
import ClientLayout from "@/components/layout/ClientLayout";

export const metadata: Metadata = {
  title: "ADIDAS | AI Shopping Experience",
  description: "Discover sport & style with adiBot — your AI shopping assistant",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <ClientLayout>
          {children}
          <ChatWidget />
        </ClientLayout>
      </body>
    </html>
  );
}
