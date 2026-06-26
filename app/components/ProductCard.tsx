import Link from "next/link";
import { Product, categoryLabels } from "@/app/lib/products";

const stockBadge = {
  "in-stock": { label: "In Stock", className: "text-emerald-400 border-emerald-400/30" },
  "low-stock": { label: "Low Stock", className: "text-amber-400 border-amber-400/30" },
  "enquire": { label: "Enquire", className: "text-gold border-gold/30" },
};

export default function ProductCard({ product }: { product: Product }) {
  const badge = stockBadge[product.stock];

  return (
    <Link href={`/product/${product.id}`}>
      <div className="group relative bg-slate/40 border border-gold/15 rounded-lg overflow-hidden hover:border-gold/50 transition-all duration-300 hover:-translate-y-0.5">
        {/* Image area */}
        <div className="h-44 bg-slate/60 flex items-center justify-center text-5xl border-b border-gold/10">
          {product.image}
        </div>

        <div className="p-4">
          {/* Game + category */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-mist uppercase tracking-widest">{product.game}</span>
            <span className="text-gold/40">·</span>
            <span className="text-xs text-mist uppercase tracking-widest">{categoryLabels[product.category]}</span>
          </div>

          <h3 className="font-display text-parchment text-sm leading-snug mb-3 group-hover:text-gold transition-colors line-clamp-2">
            {product.name}
          </h3>

          <div className="flex items-center justify-between">
            <span className="text-gold font-semibold text-base">${product.price.toFixed(2)}</span>
            <span className={`text-xs border px-2 py-0.5 rounded ${badge.className}`}>
              {badge.label}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
