import { products, categoryLabels } from "@/app/lib/products";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

const stockBadge = {
  "in-stock": { label: "In Stock", className: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10" },
  "low-stock": { label: "Low Stock", className: "text-amber-400 border-amber-400/30 bg-amber-400/10" },
  "enquire": { label: "Enquire to Order", className: "text-gold border-gold/30 bg-gold/10" },
};

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);
  if (!product) notFound();

  const badge = stockBadge[product.stock];
  const related = products.filter((p) => p.id !== product.id && (p.category === product.category || p.game === product.game)).slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <Link href="/catalogue" className="flex items-center gap-2 text-mist hover:text-gold text-sm mb-10 transition-colors">
        <ArrowLeft size={14} /> Back to Catalogue
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image */}
        <div className="bg-slate/40 border border-gold/15 rounded-xl flex items-center justify-center h-80 lg:h-auto text-8xl">
          {product.image}
        </div>

        {/* Details */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs uppercase tracking-widest text-mist">{product.game}</span>
            <span className="text-gold/40">·</span>
            <span className="text-xs uppercase tracking-widest text-mist">{categoryLabels[product.category]}</span>
          </div>

          <h1 className="font-display text-3xl text-parchment leading-snug mb-4">{product.name}</h1>

          <span className={`inline-flex text-xs border px-3 py-1 rounded mb-6 ${badge.className}`}>
            {badge.label}
          </span>

          <p className="text-mist leading-relaxed mb-8">{product.description}</p>

          <div className="text-3xl font-display text-gold mb-8">${product.price.toFixed(2)} <span className="text-base text-mist font-body">NZD</span></div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {product.tags.map((t) => (
              <span key={t} className="text-xs bg-slate/60 border border-gold/15 px-3 py-1 rounded text-mist">{t}</span>
            ))}
          </div>

          {/* CTA */}
          <div className="space-y-3">
            <Link
              href={`/enquiry?product=${encodeURIComponent(product.name)}`}
              className="flex items-center justify-center gap-2 w-full bg-gold text-ink py-3 rounded font-semibold hover:bg-gold-light transition-colors"
            >
              Enquire to Purchase <ArrowRight size={16} />
            </Link>
            <div className="flex gap-3">
              <div className="flex-1 flex items-center justify-center gap-2 border border-gold/20 rounded py-2.5 text-sm text-mist">
                💳 Stripe accepted
              </div>
              <div className="flex-1 flex items-center justify-center gap-2 border border-gold/20 rounded py-2.5 text-sm text-mist">
                🅿️ PayPal accepted
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="font-display text-2xl text-parchment mb-6">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map((p) => (
              <Link key={p.id} href={`/product/${p.id}`}>
                <div className="group bg-slate/30 border border-gold/15 rounded-lg p-4 hover:border-gold/50 transition-all flex gap-4 items-start">
                  <span className="text-3xl">{p.image}</span>
                  <div>
                    <p className="text-sm text-parchment group-hover:text-gold transition-colors line-clamp-2 font-display">{p.name}</p>
                    <p className="text-gold text-sm mt-1">${p.price.toFixed(2)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
