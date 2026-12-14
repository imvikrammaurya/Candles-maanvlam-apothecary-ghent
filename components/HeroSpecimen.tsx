"use client";
import Link from "next/link";
import { useState } from "react";

type Row = { slug: string; no: string; name: string; latin: string; image: string; batch: string; hour: string };

/**
 * The hero ledger: hovering or focusing a formula number lays its photograph over the hero frame
 * (images load only on first interaction, so the LCP image stays the only hero request).
 */
export default function HeroSpecimen({ rows, children }: { rows: Row[]; children: React.ReactNode }) {
  const [cur, setCur] = useState<number | null>(null);
  const [seen, setSeen] = useState<Set<number>>(new Set());
  const show = (i: number) => {
    setCur(i);
    setSeen((s) => (s.has(i) ? s : new Set(s).add(i)));
  };
  const r = cur === null ? null : rows[cur];
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-14">
      <div className="order-2 lg:order-1">
        <p className="kicker">The formulary · ten numbered candles</p>
        <ol className="mt-4 grid border-t border-line sm:grid-cols-2 sm:gap-x-8" onMouseLeave={() => setCur(null)}>
          {rows.map((p, i) => (
            <li key={p.slug} className="border-b border-line-soft">
              <Link
                href={`/shop/${p.slug}/`}
                onMouseEnter={() => show(i)}
                onFocus={() => show(i)}
                onBlur={() => setCur(null)}
                className={`group flex items-baseline gap-4 py-3 transition-colors ${cur === i ? "text-amber-hi" : ""}`}
              >
                <span className="mono w-7 shrink-0 text-xs text-brass">{p.no}</span>
                <span className="text-lg leading-tight md:text-xl">{p.name}</span>
                <span className="mono ml-auto hidden shrink-0 text-[0.65rem] uppercase tracking-[0.12em] text-smoke group-hover:text-amber md:inline">{p.hour}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
      <div className="relative order-1 lg:order-2">
        <div className="relative overflow-hidden border border-line bg-night-2 shadow-[0_40px_120px_-40px_rgba(233,165,76,.35)]">
          {children}
          {rows.map((p, i) =>
            seen.has(i) ? (
              <img
                key={p.slug}
                src={`/images/${p.image}-768.webp`}
                alt=""
                width={768}
                height={960}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${cur === i ? "opacity-100" : "opacity-0"}`}
              />
            ) : null
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-night/20" />
        </div>
        {/* the paper label on the jar */}
        <div className="label absolute -bottom-6 left-4 right-4 bg-[#1f1719]/95 px-5 py-4 text-center backdrop-blur-sm sm:left-10 sm:right-10" aria-live="polite">
          <p className="mono text-[0.64rem] uppercase tracking-[0.18em] text-brass">{r ? r.latin : "Kaarsenapotheek · Patershol"}</p>
          <p className="mt-1 text-2xl">{r ? `No. ${r.no} · ${r.name}` : "No. 05 · Black Fig & Cassis"}</p>
          <p className="mono mt-1 text-[0.64rem] uppercase tracking-[0.14em] text-smoke">{r ? `Batch ${r.batch} · best lit at ${r.hour}` : "Batch B-26/139 · best lit at 19:30"}</p>
        </div>
      </div>
    </div>
  );
}
