import Link from "next/link";
import Image from "next/image";
import { products } from "./lib/products";
import ProductCard from "./components/ProductCard";
import { ArrowRight, Package, Star, Shield } from "lucide-react";

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/5 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-ember/5 blur-3xl" />
        </div>

        <Image
          src="/logo-primary.png"
          alt="Wizard & Wares"
          width={320}
          height={320}
          className="mb-8 opacity-95"
          priority
        />

        <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Trading Card Specialists</p>
        <p className="text-mist text-lg max-w-xl mb-10 leading-relaxed">
          Sealed product, competitive singles, and premium accessories — curated for collectors and players who know what they're after.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/catalogue"
            className="flex items-center gap-2 bg-gold text-ink px-6 py-3 rounded font-semibold text-sm tracking-wide hover:bg-gold-light transition-colors"
          >
            Browse Catalogue <ArrowRight size={16} />
          </Link>
          <Link
            href="/enquiry"
            className="flex items-center gap-2 border border-gold/40 text-parchment px-6 py-3 rounded font-semibold text-sm tracking-wide hover:border-gold hover:text-gold transition-colors"
          >
            Send an Enquiry
          </Link>
        </div>
      </section>

      {/* Category strips */}
      <section className="section-divider py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: <Package size={20} />, label: "Sealed Product", sub: "Booster boxes, bundles & packs", href: "/catalogue?category=sealed" },
            { icon: <Star size={20} />, label: "Singles", sub: "Competitive cards & collectibles", href: "/catalogue?category=singles" },
            { icon: <Shield size={20} />, label: "Accessories", sub: "Sleeves, binders, playmats & more", href: "/catalogue?category=accessories" },
          ].map((c) => (
            <Link key={c.href} href={c.href}>
              <div className="group flex items-start gap-4 bg-slate/30 border border-gold/15 rounded-lg p-5 hover:border-gold/50 transition-all">
                <span className="text-gold mt-0.5">{c.icon}</span>
                <div>
                  <div className="font-display text-parchment group-hover:text-gold transition-colors mb-1">{c.label}</div>
                  <div className="text-sm text-mist">{c.sub}</div>
                </div>
                <ArrowRight size={16} className="ml-auto mt-1 text-mist group-hover:text-gold transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-gold mb-2">Now Available</p>
              <h2 className="font-display text-3xl text-parchment">Featured Stock</h2>
            </div>
            <Link href="/catalogue" className="text-sm text-mist hover:text-gold transition-colors flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Payment strip */}
      <section className="section-divider py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-display text-2xl text-parchment">Ready to order?</p>
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-sm text-mist">We accept:</span>
            <div className="flex gap-3">
              <span className="bg-slate border border-gold/20 px-4 py-2 rounded text-sm text-parchment font-semibold tracking-wide">💳 Stripe</span>
              <span className="bg-slate border border-gold/20 px-4 py-2 rounded text-sm text-parchment font-semibold tracking-wide">🅿️ PayPal</span>
            </div>
            <Link href="/enquiry" className="bg-gold text-ink px-5 py-2 rounded font-semibold text-sm hover:bg-gold-light transition-colors">
              Enquire Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
