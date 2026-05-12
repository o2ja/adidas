"use client";

import { useState, useCallback } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Questionnaire from "@/components/style-builder/Questionnaire";
import StylePreview from "@/components/style-builder/StylePreview";
import type { ProductResult } from "@/lib/types";
import { sendChatMessage } from "@/lib/api";

export default function StyleBuilderPage() {
  const [outfitItems, setOutfitItems] = useState<ProductResult[]>([]);
  const [reply, setReply] = useState("");
  const [followUp, setFollowUp] = useState("");
  const [loading, setLoading] = useState(false);
  const [built, setBuilt] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleGenerate = useCallback(async (data: { budget: string; style: string; occasion: string; color: string }) => {
    setLoading(true);
    setBuilt(false);
    setSaved(false);

    try {
      let message = `Build me a complete outfit with ${data.style} style for ${data.occasion}`;
      if (data.budget) message += ` with a budget ${data.budget}`;
      if (data.color) message += ` in ${data.color} color`;

      const response = await sendChatMessage(message, []);
      
      setReply(response.reply);
      setOutfitItems(response.error ? [] : response.products_found);
      setFollowUp(response.error ? "" : response.follow_up);
    } catch {
      setReply("Something went wrong. Please try again.");
      setOutfitItems([]);
      setFollowUp("");
    } finally {
      setLoading(false);
      setBuilt(true);
    }
  }, []);

  const handleReset = () => {
    setBuilt(false);
    setOutfitItems([]);
    setReply("");
    setFollowUp("");
    setSaved(false);
  };

  const handleSave = () => {
    const outfit = {
      date: new Date().toISOString(),
      items: outfitItems,
      total: outfitItems.reduce((s, i) => s + i.price, 0),
    };
    const existing = JSON.parse(localStorage.getItem("savedOutfits") || "[]");
    existing.push(outfit);
    localStorage.setItem("savedOutfits", JSON.stringify(existing));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleShare = async () => {
    const text = [
      "My adiBot outfit:",
      ...outfitItems.map((i) => `- ${i.name} ($${i.price.toFixed(2)})`),
      `Total: $${outfitItems.reduce((s, i) => s + i.price, 0).toFixed(2)}`,
    ].join("\n");

    try {
      if (navigator.share) {
        await navigator.share({ title: "My Adidas Outfit", text });
      } else {
        await navigator.clipboard.writeText(text);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }
    } catch (err) {
      if (err instanceof Error && err.name !== "AbortError") {
        console.error("Share failed:", err);
      }
    }
  };

  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="font-adidas text-3xl md:text-4xl mb-2">Style Builder</h1>
        <p className="text-adidas-gray-400 mb-8">
          Answer a few questions and let adiBot build your perfect outfit.
        </p>

        {saved && (
          <div className="mb-6 px-4 py-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
            Outfit saved successfully!
          </div>
        )}

        {!built ? (
          <Questionnaire onGenerate={handleGenerate} loading={loading} />
        ) : (
          <StylePreview
            items={outfitItems}
            reply={reply}
            followUp={followUp}
            onReset={handleReset}
            onSave={handleSave}
            onShare={handleShare}
          />
        )}
      </main>
      <Footer />
    </>
  );
}
