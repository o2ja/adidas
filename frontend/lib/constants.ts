export const COLORS = {
  black: "#000000",
  white: "#FFFFFF",
  gray100: "#F7F7F8",
  gray200: "#EBEEF0",
  gray300: "#D3D7DA",
  gray400: "#767677",
  gray500: "#282C31",
  gray600: "#1A1C1F",
} as const;

export const CATEGORIES = [
  { name: "Running", slug: "running", image: "https://placehold.co/600x400/282C31/FFFFFF?text=Running" },
  { name: "Lifestyle", slug: "lifestyle", image: "https://placehold.co/600x400/282C31/FFFFFF?text=Lifestyle" },
  { name: "Training", slug: "training", image: "https://placehold.co/600x400/282C31/FFFFFF?text=Training" },
  { name: "Originals", slug: "originals", image: "https://placehold.co/600x400/282C31/FFFFFF?text=Originals" },
] as const;

export const ALL_SIZES = ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12", "US 13"];

export const PLACEHOLDER_BASE = "https://placehold.co/600x600/282C31/FFFFFF?text=";

export function getPlaceholderImage(productName: string): string {
  return `${PLACEHOLDER_BASE}${encodeURIComponent(productName)}`;
}
