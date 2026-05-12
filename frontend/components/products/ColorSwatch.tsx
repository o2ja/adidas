const COLOR_MAP: Record<string, string> = {
  "Core Black": "#282C31",
  "Cloud White": "#F0F0F0",
  "White": "#FFFFFF",
  "White/Black": "#E8E8E8",
  "White/Green": "#E8E8E8",
  "White/Grey": "#E8E8E8",
  "Black": "#000000",
  "Grey": "#9E9E9E",
  "Navy": "#1B2A4A",
  "Solar Red": "#FF4C29",
};

interface ColorSwatchProps {
  color: string;
  selected?: boolean;
  onClick?: () => void;
}

export default function ColorSwatch({ color, selected, onClick }: ColorSwatchProps) {
  const hex = COLOR_MAP[color] || "#767677";
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-6 h-6 rounded-full border-2 transition-all ${
        selected ? "border-adidas-black scale-110" : "border-transparent"
      }`}
      style={{ backgroundColor: hex }}
      title={color}
      aria-label={color}
    />
  );
}
