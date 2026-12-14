"use client";
import { eur } from "@/lib/site";
import { useCart } from "./CartContext";

export default function QuickAdd({ slug, name, image, price }: { slug: string; name: string; image: string; price: number }) {
  const { add } = useCart();
  return (
    <button
      type="button"
      onClick={() => add({ key: `${slug}:apothecary`, slug, name, variant: "Apothecary · 220 g", price, image, href: `/shop/${slug}/` })}
      className="absolute bottom-9 right-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-amber/60 bg-night/80 text-amber transition-all duration-300 hover:bg-amber hover:text-night hover:shadow-[0_0_24px_var(--amber)] sm:right-5"
      aria-label={`Add ${name}, Apothecary 220 g, ${eur(price)}, to bag`}
      title={`Add Apothecary · ${eur(price)}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
    </button>
  );
}
