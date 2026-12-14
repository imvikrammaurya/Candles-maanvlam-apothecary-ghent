"use client";
import Link from "next/link";
import { useState } from "react";

export type VialItem = { name: string; color: string; tier?: string; fill?: number; detail: string; links?: { href: string; label: string }[] };

/** Scent notes as glowing ingredient vials. Click / tap a vial to read its card. */
export default function Vials({ items, label }: { items: VialItem[]; label: string }) {
  const [sel, setSel] = useState(0);
  const cur = items[sel];
  return (
    <div>
      <div role="group" aria-label={label} className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 pt-6 sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-6 sm:px-0">
        {items.map((v, i) => (
          <button
            key={v.name}
            type="button"
            aria-pressed={sel === i}
            onClick={() => setSel(i)}
            className="vial-btn group relative flex w-20 shrink-0 snap-center flex-col items-center gap-3 focus-visible:outline-offset-8"
            style={{ ["--c" as string]: v.color }}
          >
            <span className="vial-glow" aria-hidden="true" />
            <span className="vial" aria-hidden="true">
              <span className="vial-liquid" style={{ ["--fill" as string]: `${v.fill ?? 62}%` }} />
            </span>
            <span className="relative text-center">
              {v.tier && <span className="mono block text-[0.6rem] uppercase tracking-[0.16em] text-brass">{v.tier}</span>}
              <span className="block text-sm leading-tight">{v.name}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="label mx-auto mt-8 max-w-2xl px-6 py-5" aria-live="polite">
        <p className="mono text-[0.68rem] uppercase tracking-[0.16em] text-brass">
          Tincture card{cur.tier ? ` · ${cur.tier} note` : ""}
        </p>
        <p className="mt-1 flex items-center gap-3 text-2xl">
          <span aria-hidden="true" className="h-3 w-3 rounded-full" style={{ background: cur.color, boxShadow: `0 0 12px ${cur.color}` }} />
          {cur.name}
        </p>
        <p className="mt-2 text-parch/85">{cur.detail}</p>
        {cur.links && cur.links.length > 0 && (
          <p className="mono mt-3 text-xs uppercase tracking-[0.12em] text-smoke">
            Found in:{" "}
            {cur.links.map((l, i) => (
              <span key={l.href}>
                {i > 0 && " · "}
                <Link href={l.href} className="text-amber underline-offset-4 hover:underline">{l.label}</Link>
              </span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}
