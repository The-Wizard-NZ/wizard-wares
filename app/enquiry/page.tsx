"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle } from "lucide-react";

function EnquiryForm() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get("product") || "";

  const [form, setForm] = useState({
    name: "",
    email: "",
    product: productParam,
    quantity: "1",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto text-center py-24">
        <CheckCircle size={48} className="text-gold mx-auto mb-4" />
        <h2 className="font-display text-3xl text-parchment mb-3">Enquiry Sent</h2>
        <p className="text-mist leading-relaxed">
          Thanks {form.name} — we'll get back to you at <span className="text-parchment">{form.email}</span> within 1–2 business days.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-widest text-gold mb-2">Get in Touch</p>
        <h1 className="font-display text-4xl text-parchment">Send an Enquiry</h1>
        <p className="text-mist mt-3 leading-relaxed">
          After submitting, we'll confirm availability and send payment details via Stripe or PayPal — your choice.
        </p>
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs uppercase tracking-widest text-mist mb-2">Your Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className="w-full bg-slate/40 border border-gold/20 rounded px-4 py-3 text-sm text-parchment placeholder-mist focus:outline-none focus:border-gold/60 transition-colors"
              placeholder="Jane Smith"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-mist mb-2">Email Address *</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              className="w-full bg-slate/40 border border-gold/20 rounded px-4 py-3 text-sm text-parchment placeholder-mist focus:outline-none focus:border-gold/60 transition-colors"
              placeholder="jane@email.com"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-mist mb-2">Product / Item of Interest</label>
          <input
            type="text"
            value={form.product}
            onChange={(e) => set("product", e.target.value)}
            className="w-full bg-slate/40 border border-gold/20 rounded px-4 py-3 text-sm text-parchment placeholder-mist focus:outline-none focus:border-gold/60 transition-colors"
            placeholder="e.g. OP16 Booster Box, Lucy Leader OP15-002..."
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-mist mb-2">Quantity</label>
          <input
            type="number"
            min={1}
            value={form.quantity}
            onChange={(e) => set("quantity", e.target.value)}
            className="w-32 bg-slate/40 border border-gold/20 rounded px-4 py-3 text-sm text-parchment focus:outline-none focus:border-gold/60 transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-mist mb-2">Message *</label>
          <textarea
            rows={5}
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            className="w-full bg-slate/40 border border-gold/20 rounded px-4 py-3 text-sm text-parchment placeholder-mist focus:outline-none focus:border-gold/60 transition-colors resize-none"
            placeholder="Any details, condition preferences, bulk orders, or questions..."
          />
        </div>

        <div className="border border-gold/20 rounded-lg p-4 bg-slate/20">
          <p className="text-xs uppercase tracking-widest text-gold mb-3">Preferred Payment</p>
          <div className="flex gap-3">
            <span className="flex items-center gap-2 bg-slate border border-gold/20 px-4 py-2 rounded text-sm text-parchment">💳 Stripe</span>
            <span className="flex items-center gap-2 bg-slate border border-gold/20 px-4 py-2 rounded text-sm text-parchment">🅿️ PayPal</span>
            <span className="text-xs text-mist self-center">— specify in your message</span>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!form.name || !form.email || !form.message}
          className="w-full bg-gold text-ink py-3.5 rounded font-semibold tracking-wide hover:bg-gold-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Send Enquiry
        </button>
      </div>
    </div>
  );
}

export default function EnquiryPage() {
  return (
    <Suspense fallback={<div className="max-w-2xl mx-auto px-6 py-12 text-mist">Loading...</div>}>
      <EnquiryForm />
    </Suspense>
  );
}
