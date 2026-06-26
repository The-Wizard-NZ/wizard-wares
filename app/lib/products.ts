export type Category = "sealed" | "singles" | "accessories";

export interface Product {
  id: string;
  name: string;
  category: Category;
  game: string;
  price: number;
  image: string;
  description: string;
  stock: "in-stock" | "low-stock" | "enquire";
  tags: string[];
}

export const products: Product[] = [
  // Sealed
  {
    id: "op16-booster-box",
    name: "OP16 — The Time of Battle Booster Box",
    category: "sealed",
    game: "One Piece TCG",
    price: 149.99,
    image: "🃏",
    description: "24-pack booster box from the latest One Piece TCG set. Includes chance at SPs, Secret Rares and alternate arts.",
    stock: "in-stock",
    tags: ["One Piece", "OP16", "Booster Box"],
  },
  {
    id: "op16-booster-pack",
    name: "OP16 — Booster Pack",
    category: "sealed",
    game: "One Piece TCG",
    price: 7.49,
    image: "🃏",
    description: "Single booster pack from The Time of Battle. 12 cards per pack.",
    stock: "in-stock",
    tags: ["One Piece", "OP16", "Pack"],
  },
  {
    id: "ptcg-sv-booster",
    name: "Scarlet & Violet Booster Box",
    category: "sealed",
    game: "Pokémon TCG",
    price: 179.99,
    image: "⚡",
    description: "36-pack Pokémon TCG Scarlet & Violet booster box. Factory sealed.",
    stock: "low-stock",
    tags: ["Pokémon", "Scarlet & Violet", "Booster Box"],
  },
  {
    id: "mtg-dsk-bundle",
    name: "Duskmourn Bundle",
    category: "sealed",
    game: "Magic: The Gathering",
    price: 69.99,
    image: "🔮",
    description: "MTG Duskmourn: House of Horror Bundle — 9 booster packs, oversized card, dice, and more.",
    stock: "in-stock",
    tags: ["MTG", "Duskmourn", "Bundle"],
  },

  // Singles
  {
    id: "luffy-op15-sp",
    name: "Monkey D. Luffy — OP15-001 SP",
    category: "singles",
    game: "One Piece TCG",
    price: 89.99,
    image: "⭐",
    description: "Secret Parallel Luffy from Pillars of Strength. Near Mint condition.",
    stock: "in-stock",
    tags: ["One Piece", "OP15", "SP", "Luffy"],
  },
  {
    id: "lucy-op15-002",
    name: "Lucy (Luffy) — OP15-002 Leader",
    category: "singles",
    game: "One Piece TCG",
    price: 34.99,
    image: "⭐",
    description: "Blue/Red Dressrosa leader card. Competitive staple. Near Mint.",
    stock: "in-stock",
    tags: ["One Piece", "OP15", "Leader", "Lucy"],
  },
  {
    id: "charizard-ex-sv",
    name: "Charizard ex — SV3 052/193",
    category: "singles",
    game: "Pokémon TCG",
    price: 44.99,
    image: "⭐",
    description: "Double Rare Charizard ex from Obsidian Flames. Near Mint.",
    stock: "low-stock",
    tags: ["Pokémon", "Charizard", "Double Rare"],
  },
  {
    id: "black-lotus-proxy",
    name: "Collector's Black Lotus Art Print",
    category: "singles",
    game: "Magic: The Gathering",
    price: 19.99,
    image: "⭐",
    description: "Premium art proxy for display or casual play. Not tournament legal.",
    stock: "in-stock",
    tags: ["MTG", "Collector", "Art Print"],
  },

  // Accessories
  {
    id: "dragon-shield-100",
    name: "Dragon Shield Classic Sleeves — 100ct",
    category: "accessories",
    game: "All Games",
    price: 14.99,
    image: "🛡️",
    description: "The gold standard in card sleeves. Available in multiple colours. Fits standard TCG cards.",
    stock: "in-stock",
    tags: ["Sleeves", "Dragon Shield", "Protection"],
  },
  {
    id: "ultimate-guard-boulder",
    name: "Ultimate Guard Boulder 100+ Deck Case",
    category: "accessories",
    game: "All Games",
    price: 24.99,
    image: "🛡️",
    description: "Rigid polypropylene deck box. Holds 100 double-sleeved cards. Multiple colours available.",
    stock: "in-stock",
    tags: ["Deck Box", "Ultimate Guard", "Storage"],
  },
  {
    id: "playmat-op16",
    name: "One Piece TCG OP16 Official Playmat",
    category: "accessories",
    game: "One Piece TCG",
    price: 39.99,
    image: "🛡️",
    description: "Official Bandai playmat featuring The Time of Battle artwork. Non-slip rubber base.",
    stock: "enquire",
    tags: ["Playmat", "One Piece", "OP16"],
  },
  {
    id: "binder-portfolio-9",
    name: "9-Pocket Premium Binder — 360 cards",
    category: "accessories",
    game: "All Games",
    price: 29.99,
    image: "🛡️",
    description: "Side-loading 9-pocket binder. 40 pages, holds 360 cards. Durable zipper closure.",
    stock: "in-stock",
    tags: ["Binder", "Storage", "Collection"],
  },
];

export const categoryLabels: Record<Category, string> = {
  sealed: "Sealed Product",
  singles: "Singles",
  accessories: "Accessories",
};

export const games = ["All Games", "One Piece TCG", "Pokémon TCG", "Magic: The Gathering"];
