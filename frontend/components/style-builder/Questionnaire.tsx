"use client";

import { useState } from "react";

interface FormData {
  budget: string;
  style: string;
  occasion: string;
  color: string;
}

interface QuestionnaireProps {
  onGenerate: (data: FormData) => void;
  loading?: boolean;
}

const BUDGETS = [
  { label: "Under $200", value: "under 200" },
  { label: "$200 – $350", value: "200 to 350" },
  { label: "$350 – $500", value: "350 to 500" },
  { label: "No limit", value: "no limit" },
];

const STYLES = [
  { label: "Sporty", value: "sporty" },
  { label: "Streetwear", value: "streetwear" },
  { label: "Minimal", value: "minimal" },
  { label: "Classic", value: "classic" },
  { label: "Bold", value: "bold" },
];

const OCCASIONS = [
  { label: "Running", value: "running" },
  { label: "Gym", value: "gym" },
  { label: "Casual", value: "casual" },
  { label: "Travel", value: "travel" },
  { label: "Smart", value: "smart" },
];

export default function Questionnaire({ onGenerate, loading }: QuestionnaireProps) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>({
    budget: "",
    style: "",
    occasion: "",
    color: "",
  });

  const update = (field: keyof FormData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
    if (step < 3) {
      setStep((s) => s + 1);
    }
  };

  const steps = [
    {
      title: "What's your budget?",
      options: BUDGETS,
      field: "budget" as const,
    },
    {
      title: "Pick a style",
      options: STYLES,
      field: "style" as const,
    },
    {
      title: "What's the occasion?",
      options: OCCASIONS,
      field: "occasion" as const,
    },
    {
      title: "Color preference (optional)",
      custom: true,
      field: "color" as const,
    },
  ];

  const current = steps[step];

  return (
    <div className="bg-white rounded-2xl border border-adidas-gray-200 p-6 md:p-8">
      <div className="flex items-center gap-2 mb-6">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i <= step ? "bg-adidas-black" : "bg-adidas-gray-200"
            }`}
          />
        ))}
      </div>

      <h3 className="font-adidas text-2xl mb-6">{current.title}</h3>

      {current.custom ? (
        <div className="space-y-4">
          <input
            type="text"
            value={data.color}
            onChange={(e) => setData((prev) => ({ ...prev, color: e.target.value }))}
            placeholder="e.g. black, white, or any color"
            className="w-full px-4 py-3 border border-adidas-gray-300 rounded-lg outline-none focus:border-adidas-black transition-colors"
          />
          <div className="flex gap-3">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="px-6 py-2.5 border border-adidas-gray-300 rounded-lg text-sm font-medium hover:bg-adidas-gray-100 transition-colors"
            >
              Back
            </button>
            <button
              onClick={() => onGenerate(data)}
              disabled={loading}
              className="flex-1 px-6 py-2.5 bg-adidas-black text-white rounded-lg text-sm font-semibold uppercase tracking-wide hover:bg-adidas-gray-600 transition-colors disabled:opacity-50"
            >
              {loading ? "Building..." : "Build My Outfit"}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {"options" in current && current.options && current.options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => update(current.field, opt.value)}
              className={`p-4 rounded-xl border text-left transition-all ${
                data[current.field] === opt.value
                  ? "border-adidas-black bg-adidas-gray-100"
                  : "border-adidas-gray-200 hover:border-adidas-gray-400"
              }`}
            >
              <span className="text-sm font-medium">{opt.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
