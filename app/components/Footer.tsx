import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-gold/20 mt-24 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image src="/logo-icon.png" alt="Wizard & Wares" width={36} height={36} className="opacity-90" />
            <span className="font-display text-lg text-parchment">
              wizard <span className="text-gold">&</span> wares
            </span>
          </div>
          <p className="text-mist text-sm leading-relaxed">
            Your specialist TCG store for sealed product, singles, and accessories — serving collectors and competitors alike.
          </p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-gold mb-4">Shop</h4>
          <ul className="space-y-2 text-sm text-mist">
            <li><Link href="/catalogue?category=sealed" className="hover:text-parchment transition-colors">Sealed Product</Link></li>
            <li><Link href="/catalogue?category=singles" className="hover:text-parchment transition-colors">Singles</Link></li>
            <li><Link href="/catalogue?category=accessories" className="hover:text-parchment transition-colors">Accessories</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-gold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-mist">
            <li><Link href="/enquiry" className="hover:text-parchment transition-colors">Send an Enquiry</Link></li>
          </ul>
          <div className="mt-6">
            <h4 className="text-xs uppercase tracking-widest text-gold mb-3">We Accept</h4>
            <div className="flex gap-3">
              <span className="text-xs bg-slate px-3 py-1 rounded text-parchment border border-gold/20">Stripe</span>
              <span className="text-xs bg-slate px-3 py-1 rounded text-parchment border border-gold/20">PayPal</span>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-gold/10 text-center text-xs text-mist">
        © {new Date().getFullYear()} Wizard & Wares Ltd. All rights reserved.
      </div>
    </footer>
  );
}
