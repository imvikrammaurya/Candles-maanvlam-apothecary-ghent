"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site, eur } from "@/lib/site";
import { useCart } from "./CartContext";

/** The bag as a dispensary ledger: numbered lines, ruled columns, a free-shipping wick that burns down. */
export default function CartDrawer() {
  const { lines, open, setOpen, subtotal, setQty, remove, count } = useCart();
  const [checkout, setCheckout] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement as HTMLElement;
      document.body.style.overflow = "hidden";
      setTimeout(() => closeRef.current?.focus(), 60);
    } else {
      document.body.style.overflow = "";
      setCheckout(false);
      lastFocus.current?.focus?.();
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const hasBox = lines.some((l) => l.slug === "ritual-box");
  const left = hasBox ? 0 : Math.max(0, site.freeShippingThreshold - subtotal);
  const pct = hasBox ? 100 : Math.min(100, (subtotal / site.freeShippingThreshold) * 100);
  const shipping = subtotal === 0 || left === 0 ? 0 : site.flatShipping;
  const total = subtotal + shipping;
  const body = encodeURIComponent(
    `Goedenavond Maanvlam! I would like to order:\n\n${lines.map((l, i) => `${i + 1}. ${l.qty} × ${l.name} (${l.variant}): ${eur(l.price * l.qty)}`).join("\n")}\n\nSubtotal: ${eur(subtotal)}\nShipping: ${shipping ? eur(shipping) : "Free"}\nTotal: ${eur(total)}\n\nName:\nDelivery address:\n`
  );

  return (
    <div className={`fixed inset-0 z-[75] ${open ? "" : "pointer-events-none invisible"}`} inert={!open} style={{ transition: open ? "none" : "visibility 0s .6s" }}>
      <div className={`absolute inset-0 bg-black/70 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} onClick={() => setOpen(false)} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Dispensary bag"
        className={`absolute bottom-0 right-0 flex h-[92%] w-full flex-col overflow-hidden border-l border-line bg-night-2 shadow-[0_0_80px_rgba(0,0,0,.8)] transition-transform duration-[600ms] ease-[cubic-bezier(.16,.9,.2,1)] sm:top-0 sm:h-full sm:max-w-md ${open ? "translate-x-0 translate-y-0" : "translate-y-full sm:translate-x-full sm:translate-y-0"}`}
      >
        <div className="border-b border-line px-6 pb-5 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="kicker">Dispensary ledger</p>
              <h2 className="mt-1 text-3xl">Your bag <span className="text-amber">({count})</span></h2>
            </div>
            <button ref={closeRef} type="button" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full border border-line hover:border-amber" aria-label="Close bag">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <p className="mt-4 text-sm text-parch/85" aria-live="polite">
            {hasBox ? "A ritual box is in your bag: delivery is on us." : left > 0 ? <>Add <strong className="text-amber-hi">{eur(Math.round(left * 100) / 100)}</strong> for free delivery to BE, NL and LU.</> : "Free delivery unlocked."}
          </p>
          {/* the wick: a fuse that burns towards the flame as the bag fills */}
          <div className="relative mt-3 flex items-center" role="progressbar" aria-label="Progress to free delivery" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
            <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-parch/10">
              <div className="h-full bg-gradient-to-r from-oxblood-2 via-amber to-amber-hi shadow-[0_0_12px_var(--amber)] transition-[width] duration-700" style={{ width: `${pct}%` }} />
            </div>
            <span className={`flame ml-2 text-base transition-opacity duration-500 ${pct >= 100 ? "opacity-100" : "opacity-30"}`} aria-hidden="true" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {lines.length === 0 ? (
            <div className="py-14 text-center">
              <p className="text-3xl italic">The ledger is empty.</p>
              <p className="mt-2 text-smoke">Begin with a bestseller, or let us prescribe one.</p>
              <div className="mt-6 flex flex-col gap-3">
                <Link href="/shop/" onClick={() => setOpen(false)} className="btn btn-amber">See all ten formulas</Link>
                <Link href="/scent-finder/" onClick={() => setOpen(false)} className="btn btn-ghost">Take the consultation</Link>
              </div>
            </div>
          ) : (
            <ol className="divide-y divide-line-soft">
              {lines.map((l, i) => (
                <li key={l.key} className="flex gap-4 py-5">
                  <span className="mono w-5 shrink-0 pt-1 text-xs text-brass">{String(i + 1).padStart(2, "0")}</span>
                  <img src={`/images/${l.image}-480.webp`} alt="" width={64} height={84} loading="lazy" className="h-[84px] w-16 shrink-0 object-cover" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link href={l.href} onClick={() => setOpen(false)} className="text-lg leading-tight hover:text-amber-hi hover:underline">{l.name}</Link>
                        <p className="mono text-xs text-smoke">{l.variant}</p>
                      </div>
                      <p className="mono shrink-0 text-sm">{eur(l.price * l.qty)}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center border border-line">
                        <button type="button" className="grid h-9 w-9 place-items-center hover:text-amber" onClick={() => setQty(l.key, l.qty - 1)} aria-label={`Decrease quantity of ${l.name}`}>−</button>
                        <span className="mono w-7 text-center text-sm">{l.qty}</span>
                        <button type="button" className="grid h-9 w-9 place-items-center hover:text-amber" onClick={() => setQty(l.key, l.qty + 1)} aria-label={`Increase quantity of ${l.name}`}>+</button>
                      </div>
                      <button type="button" onClick={() => remove(l.key)} className="mono text-xs uppercase tracking-[0.12em] text-smoke underline underline-offset-4 hover:text-amber-hi">Strike out</button>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-line px-6 py-5">
            <dl className="mono space-y-1 text-sm">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{eur(subtotal)}</dd></div>
              <div className="flex justify-between text-smoke"><dt>Delivery</dt><dd>{shipping ? eur(shipping) : "Free"}</dd></div>
              <div className="flex justify-between text-smoke"><dt>Incl. 21% Belgian VAT</dt><dd>{eur(Math.round((total - total / (1 + site.vat)) * 100) / 100)}</dd></div>
            </dl>
            {!checkout ? (
              <button type="button" onClick={() => setCheckout(true)} className="btn btn-amber mt-4 w-full">Checkout · {eur(total)}</button>
            ) : (
              <div className="label mt-4 p-4 text-sm" role="status">
                <p>Demo store: payment with Bancontact, cards and iDEAL connects through Shopify / Stripe at launch.</p>
                <p className="mt-1 text-smoke">No card details are collected here. Send this order to the apothecary by email instead.</p>
                <a className="btn btn-amber mt-3 w-full" href={`mailto:${site.email}?subject=${encodeURIComponent("Order request")}&body=${body}`}>Email this order</a>
              </div>
            )}
            <p className="mono mt-3 text-center text-[0.68rem] uppercase tracking-[0.12em] text-smoke">Dispatched from Patershol in 1–2 working days · 30-day returns on unlit candles</p>
          </div>
        )}
      </aside>
    </div>
  );
}
