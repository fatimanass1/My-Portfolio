import { Flower, Heart, Sparkle, Star } from "lucide-react";

const ICONS = [Star, Heart, Flower, Sparkle];

export function DoodleIcon({ index, size = 20 }: { index: number; size?: number }) {
  const Icon = ICONS[index] ?? Star;
  return <Icon size={size} strokeWidth={1.8} aria-hidden />;
}
