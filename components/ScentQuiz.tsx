"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { products, type Product } from "@/lib/products";
import { eur } from "@/lib/site";
import { useCart } from "./CartContext";

type A = { mood?: Product["mood"][number]; room?: Product["rooms"][number]; season?: Product["seasons"][number] };
const Q = [
  { key: "mood" as const, q: "How should the evening feel?", o: [
    { v: "still", label: "Still", hint: "Quiet room, slow breath" },
    { v: "deep", label: "Deep", hint: "Leather chair, late talk" },
    { v: "bright", label: "Awake", hint: "Lamps on, windows open" },
    { v: "sensual", label: "Close", hint: "Two glasses, low light" },
  ] },
  { key: "room" as const, q: "Where will it burn?", o: [
    { v: "living", label: "Living room", hint: "Big room, long evenings" },
    { v: "bedroom", label: "Bedroom", hint: "Small, soft, close" },
    { v: "study", label: "Study", hint: "Books, a desk, focus" },
    { v: "bath", label: "Bathroom", hint: "Steam and stillness" },
  ] },
  { key: "season" as const, q: "Which night do you miss most?", o: [
    { v: "winter", label: "December", hint: "Dark by half past four" },
    { v: "autumn", label: "October", hint: "Rain on the cobbles" },
    { v: "spring", label: "April", hint: "First warm evening" },
    { v: "summer", label: "July", hint: "Jasmine at midnight" },
  ] },
];

const score = (p: Product, a: A) =>
  (a.mood && p.mood.includes(a.mood) ? 3 : 0) + (a.room && p.rooms.includes(a.room) ? 2 : 0) + (a.season && p.seasons.includes(a.season) ? 2 : 0) + (p.bestseller ? 0.3 : 0);

/** A three-question consultation that writes a "prescription" slip. */
export default function ScentQuiz() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<A>({});
  const head = useRef<HTMLHeadingElement>(null);
  const { add } = useCart();
  const done = step >= Q.length;
  const ranked = done ? [...products].sort((x, y) => score(y, a) - score(x, a)) : [];
  const m = ranked[0];

  const pick = (k: keyof A, v: string) => {
    setA((p) => ({ ...p, [k]: v }));
    setStep((s) => s + 1);
    setTimeout(() => head.current?.focus(), 30);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <ol className="flex justify-center gap-2" aria-hidden="true">
        {Q.map((_, i) => (
          <li key={i} className={`h-[3px] w-14 transition-colors duration-500 ${i < step ? "bg-amber shadow-[0_0_10px_var(--amber)]" : "bg-parch/15"}`} />
        ))}
      </ol>
      <p className="mono mt-3 text-center text-xs uppercase tracking-[0.14em] text-smoke">{done ? "Your prescription" : `Question ${step + 1} of ${Q.length}`}</p>
      {!done ? (
        <fieldset key={step} className="mt-6 min-w-0 text-center">
          <legend className="mx-auto">
            <h2 ref={head} tabIndex={-1} className="serif-md focus:outline-none">{Q[step].q}</h2>
          </legend>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {Q[step].o.map((o, i) => (
              <button key={o.v} type="button" onClick={() => pick(Q[step].key, o.v)} className="group flex items-baseline gap-4 border border-line px-6 py-6 text-left transition-all duration-500 hover:border-amber hover:bg-amber/5 hover:shadow-[0_0_40px_-12px_var(--amber)]">
                <span className="mono text-sm text-brass">{String.fromCharCode(97 + i)}.</span>
                <span>
                  <span className="block text-3xl group-hover:text-amber-hi">{o.label}</span>
                  <span className="mt-1 block text-smoke">{o.hint}</span>
                </span>
              </button>
            ))}
          </div>
          {step > 0 && <button type="button" onClick={() => setStep((s) => s - 1)} className="mono mt-8 text-xs uppercase tracking-[0.14em] underline underline-offset-4">← Back</button>}
        </fieldset>
      ) : (
        <div className="mt-6" aria-live="polite">
          <div className="grid overflow-hidden border border-line bg-night-2 md:grid-cols-[0.9fr_1.1fr]">
            <img src={`/images/${m.images[0]}-768.webp`} alt={`No. ${m.no} ${m.name} candle`} width={768} height={768} className="aspect-square h-full w-full object-cover" />
            <div className="flex flex-col p-7 md:p-10">
              <p className="mono text-xs uppercase tracking-[0.16em] text-brass">Rx · Maanvlam apothecary · Patershol</p>
              <h2 ref={head} tabIndex={-1} className="serif-lg mt-3 focus:outline-none">No. {m.no}<br />{m.name}</h2>
              <p className="mono mt-2 text-xs uppercase tracking-[0.14em] text-amber">{m.latin}</p>
              <p className="mt-4 text-parch/85">{m.short}</p>
              <p className="mono mt-4 border-t border-dashed border-line pt-4 text-sm leading-relaxed text-parch/85">
                Sig.: light at {m.hour}. Burn 2–3 hours. Trim to 5 mm. Repeat nightly as needed.
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <button type="button" className="btn btn-amber" onClick={() => add({ key: `${m.slug}:apothecary`, slug: m.slug, name: `No. ${m.no} ${m.name}`, variant: "Apothecary · 220 g", price: m.base, image: m.images[0], href: `/shop/${m.slug}/` })}>
                  Dispense · {eur(m.base)}
                </button>
                <Link href={`/shop/${m.slug}/`} className="btn btn-ghost">Read the formula</Link>
              </div>
            </div>
          </div>
          <h3 className="mt-10 text-2xl">Second opinions</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {ranked.slice(1, 3).map((r) => (
              <li key={r.slug}>
                <Link href={`/shop/${r.slug}/`} className="flex items-center gap-4 border border-line p-3 hover:border-amber">
                  <img src={`/images/${r.images[0]}-480.webp`} alt="" width={64} height={80} loading="lazy" className="h-20 w-16 object-cover" />
                  <span>
                    <span className="mono block text-xs text-brass">No. {r.no}</span>
                    <span className="block text-xl">{r.name}</span>
                    <span className="text-sm text-smoke">from {eur(24)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => { setA({}); setStep(0); }} className="mono mt-8 text-xs uppercase tracking-[0.14em] underline underline-offset-4">Start again</button>
        </div>
      )}
    </div>
  );
}
