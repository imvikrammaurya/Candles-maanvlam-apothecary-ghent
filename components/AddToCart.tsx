"use client";
import { useState } from "react";
import type { Variant } from "@/lib/products";
import { eur } from "@/lib/site";
import { useCart } from "./CartContext";

export default function AddToCart({ slug, name, image, variants }: { slug: string; name: string; image: string; variants: Variant[] }) {
  const { add } = useCart();
  const [vid, setVid] = useState("apothecary");
  const [qty, setQty] = useState(1);
  const v = variants.find((x) => x.id === vid)!;
  return (
    <div className="mt-8">
      <fieldset className="min-w-0">
        <legend className="kicker">Choose a vessel</legend>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {variants.map((x, k) => (
            <label key={x.id} className={`flex cursor-pointer flex-col items-center border px-2 pb-3 pt-4 text-center transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-amber ${vid === x.id ? "border-amber bg-amber/10" : "border-line hover:border-brass"}`}>
              <input type="radio" name="size" value={x.id} checked={vid === x.id} onChange={() => setVid(x.id)} className="sr-only" />
              <span aria-hidden="true" className="mb-2 block rounded-b-md rounded-t-sm border border-parch/30 bg-gradient-to-t from-amber/40 to-transparent" style={{ width: 14 + k * 8, height: 18 + k * 9 }} />
              <span className="text-lg">{x.label}</span>
              <span className="mono text-[0.68rem] text-smoke">{x.weight} · {x.burn}</span>
              <span className="mono mt-1 text-sm text-amber-hi">{eur(x.price)}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 flex gap-3">
        <div className="flex items-center border border-line">
          <button type="button" className="grid h-12 w-11 place-items-center text-lg hover:text-amber" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
          <output className="mono w-8 text-center" aria-live="polite" aria-label={`Quantity ${qty}`}>{qty}</output>
          <button type="button" className="grid h-12 w-11 place-items-center text-lg hover:text-amber" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity">+</button>
        </div>
        <button type="button" className="btn btn-amber flex-1" onClick={() => add({ key: `${slug}:${v.id}`, slug, name, variant: `${v.label} · ${v.weight}`, price: v.price, image, href: `/shop/${slug}/` }, qty)}>
          Add to bag · {eur(v.price * qty)}
        </button>
      </div>
    </div>
  );
}
