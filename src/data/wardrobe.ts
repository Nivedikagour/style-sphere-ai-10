export type Item = {
  id: string;
  name: string;
  brand: string;
  category: string;
  color: string;
  swatch: string;
  season: string;
  worn: number;
  favorite: boolean;
};

export const categories = [
  "All",
  "Upper Wear",
  "Bottom Wear",
  "Footwear",
  "Accessories",
  "Outerwear",
] as const;

export const items: Item[] = [
  { id: "1", name: "Oversized Boxy Tee", brand: "COS", category: "Upper Wear", color: "Off White", swatch: "oklch(0.96 0.01 90)", season: "All Season", worn: 24, favorite: true },
  { id: "2", name: "Pleated Cream Trousers", brand: "Uniqlo U", category: "Bottom Wear", color: "Cream", swatch: "oklch(0.92 0.03 85)", season: "Summer", worn: 11, favorite: true },
  { id: "3", name: "Low-Top Leather Sneakers", brand: "Common Projects", category: "Footwear", color: "White", swatch: "oklch(0.97 0 0)", season: "All Season", worn: 41, favorite: false },
  { id: "4", name: "Washed Black Denim", brand: "Acne Studios", category: "Bottom Wear", color: "Faded Black", swatch: "oklch(0.32 0.01 280)", season: "All Season", worn: 33, favorite: false },
  { id: "5", name: "Cashmere Crewneck", brand: "Arket", category: "Upper Wear", color: "Oat", swatch: "oklch(0.87 0.03 80)", season: "Winter", worn: 8, favorite: true },
  { id: "6", name: "Silver Link Watch", brand: "Seiko", category: "Accessories", color: "Silver", swatch: "oklch(0.83 0.01 250)", season: "All Season", worn: 52, favorite: true },
  { id: "7", name: "Olive Cargo Pants", brand: "Carhartt", category: "Bottom Wear", color: "Olive", swatch: "oklch(0.55 0.06 120)", season: "Autumn", worn: 6, favorite: false },
  { id: "8", name: "Suede Bomber Jacket", brand: "Massimo Dutti", category: "Outerwear", color: "Taupe", swatch: "oklch(0.63 0.04 70)", season: "Autumn", worn: 4, favorite: false },
  { id: "9", name: "Ribbed Tank Top", brand: "Zara", category: "Upper Wear", color: "White", swatch: "oklch(0.98 0 0)", season: "Summer", worn: 19, favorite: false },
  { id: "10", name: "Chelsea Boots", brand: "Dr. Martens", category: "Footwear", color: "Black", swatch: "oklch(0.24 0.01 280)", season: "Winter", worn: 14, favorite: false },
  { id: "11", name: "Gold Curb Chain", brand: "Mejuri", category: "Accessories", color: "Gold", swatch: "oklch(0.82 0.11 85)", season: "All Season", worn: 37, favorite: true },
  { id: "12", name: "Navy Wool Blazer", brand: "Suitsupply", category: "Outerwear", color: "Navy", swatch: "oklch(0.35 0.07 260)", season: "Autumn", worn: 5, favorite: false },
];

export const outfits = [
  {
    id: "o1",
    title: "Quiet Luxury Brunch",
    date: "Jul 12",
    place: "Bandra, Mumbai",
    weather: "31°C · Clear",
    mood: "Effortless",
    pieces: ["White Tank Top", "Cream Pants", "White Sneakers", "Silver Watch"],
    why: "Tonal cream on white keeps contrast low and reads expensive; silver echoes the sneaker sole.",
  },
  {
    id: "o2",
    title: "Airport Layered",
    date: "Jul 09",
    place: "DEL → CDG",
    weather: "18°C · Rain",
    mood: "Comfort",
    pieces: ["Cashmere Crewneck", "Washed Black Denim", "Chelsea Boots"],
    why: "Neutral base with a warm oat top balances cool black denim for a long-haul day.",
  },
  {
    id: "o3",
    title: "Street Contrast",
    date: "Jul 04",
    place: "Campus",
    weather: "27°C · Cloudy",
    mood: "Bold",
    pieces: ["Oversized Boxy Tee", "Olive Cargo Pants", "Leather Sneakers", "Gold Chain"],
    why: "Olive + off-white sits in the earth-tone family; gold warms the whole palette.",
  },
];

export const recommendations = [
  {
    id: "r1",
    title: "Today · 29°C, humid",
    look: "Ribbed Tank + Pleated Cream Trousers + White Sneakers",
    reason: "Breathable layers, low contrast, and a light palette that reflects heat.",
    score: 94,
  },
  {
    id: "r2",
    title: "Date Night · 8 PM",
    look: "Cashmere Crewneck + Washed Black Denim + Chelsea Boots",
    reason: "Oat over black is a classic warm-cool split that flatters your skin tone.",
    score: 91,
  },
  {
    id: "r3",
    title: "Business Meeting",
    look: "Navy Blazer + Off White Tee + Cream Trousers",
    reason: "Navy and cream is the safest high-status combination in color theory.",
    score: 89,
  },
];
