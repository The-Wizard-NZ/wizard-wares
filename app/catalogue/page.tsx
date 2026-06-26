"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { products, Category, games, categoryLabels } from "@/app/lib/products";
import ProductCard from "@/app/components/ProductCard";
import { Search } from "lucide-react";

const categories: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "All Products" },
  { value: "sealed", label: "Sealed" },
  { value: "singles", label: "Singles" },
  { value: "accessories", label: "Accessories" },
];

function CatalogueInner() {
  const searchParams = useSearchParams();
  const initialCat = (searchParams.get("category") as Category) || "all";

  const [category, setCategory] = useState<Category | "all">(initialCat);
  const [game, setGame] = useState("All Games");
  const [query, setQuery] = useState("");

  const filtered = products.filter((p) => {
    const catMatch = category === "all" || p.category === category;
    const gameMatch = game === "All Games" || p.game === game;
    const queryMatch =
      !query ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
    return catMatch && gameMatch && queryMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-widest text-gold mb-2">Browse</p>
        <h1 className="font-display text-4xl text-parchment">Catalogue</h1>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-mist" />
          <input
            type="text"
            placeholder="Search cards, sets, accessories..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate/40 border border-gold/20 rounded pl-9 pr-4 py-2.5 text-sm text-parchment placeholder-mist focus:outline-none focus:border-gold/60 transition-colors"
          />
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 flex-wrap">
          {categories.map((c) => (
            <button
              key={c.value}
              onClick={() => setCategory(c.value)}
              className={`px-4 py-2 rounded text-sm transition-colors border ${
                category === c.value
                  ? "bg-gold text-ink border-gold font-semibold"
                  : "border-gold/20 text-mist hover:text-parchment hover:border-gold/40"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Game filter */}
        <select
          value={game}
          onChange={(e) => setGame(e.target.value)}
          className="bg-slate/40 border border-gold/20 rounded px-3 py-2.5 text-sm text-parchment focus:outline-none focus:border-gold/60 transition-colors"
        >
          {games.map((g) => (
            <option key={g} value={g} className="bg-slate">
              {g}
            </option>
          ))}
        </select>
      </div>

      {/* Results count */}
      <p className="text-sm text-mist mb-6">
        {filtered.length} product{filtered.length !== 1 ? "s" : ""}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24">
          <p className="text-4xl mb-4">🔍</p>
          <p className="text-parchment font-display text-xl mb-2">Nothing found</p>
          <p className="text-mist text-sm">Try adjusting your filters or search term.</p>
        </div>
      )}
    </div>
  );
}

export default function CataloguePage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-12 text-mist">Loading...</div>}>
      <CatalogueInner />
    </Suspense>
  );
}
