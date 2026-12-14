import Link from "next/link";
import { site } from "@/lib/site";
import JsonLd from "./JsonLd";

/** The Maanvlam mark: a crescent moon cradling a flame. */
export function MoonMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true" focusable="false">
      <path d="M22.5 6.5a11 11 0 1 0 3 15.6A9 9 0 0 1 22.5 6.5Z" stroke="currentColor" strokeWidth="1.3" />
      <path d="M16 9.5c1.9 2.3 2.8 4 2.8 5.5a2.8 2.8 0 0 1-5.6 0c0-1.1.6-2 1.3-2.8.2 1 .7 1.5 1.3 1.6-.3-1.5-.2-2.8.2-4.3Z" fill="var(--amber)" />
    </svg>
  );
}

export function CandleFlame({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`flame inline-block ${className}`} />;
}

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="wrap pt-6">
        <ol className="mono flex flex-wrap items-center gap-2 text-[0.72rem] uppercase tracking-[0.14em] text-smoke">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true" className="text-brass">/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-parch">{c.name}</span>
              ) : (
                <Link href={c.href} className="hover:text-amber-hi hover:underline hover:underline-offset-4">{c.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${site.url}${c.href}` })) }} />
    </>
  );
}

export function Stars({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span role="img" aria-label={`${value.toFixed(1)} out of 5`} className={`inline-flex gap-0.5 text-amber ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5" aria-hidden="true">
          <path d="M10 2l2.3 5 5.4.5-4 3.7 1.2 5.3L10 13.8 5.1 16.5l1.2-5.3-4-3.7 5.4-.5L10 2Z" fill={i < Math.round(value) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.1" />
        </svg>
      ))}
    </span>
  );
}

/** Inner-page head: a left-aligned apothecary ledger heading with a folio number. */
export function PageHead({ folio, kicker, title, intro, children }: { folio: string; kicker: string; title: React.ReactNode; intro?: string; children?: React.ReactNode }) {
  return (
    <header className="wrap grid gap-6 pb-12 pt-10 md:grid-cols-[8rem_1fr] md:pb-16 md:pt-14">
      <p className="mono text-sm text-brass" aria-hidden="true">
        Fol. {folio}
        <span className="mt-2 block h-px w-16 bg-brass/60" />
      </p>
      <div>
        <p className="kicker">{kicker}</p>
        <h1 className="serif-lg mt-4 max-w-5xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-parch/85">{intro}</p>}
        {children}
      </div>
    </header>
  );
}

export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee-wrap overflow-hidden ${className}`} aria-hidden="true">
      <div className="marquee">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-6 whitespace-nowrap px-3 text-2xl italic md:text-3xl">
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-amber shadow-[0_0_10px_var(--amber)]" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Apothecary label strip: formula number, batch, pour date. */
export function LabelStrip({ no, batch, poured, className = "" }: { no: string; batch: string; poured: string; className?: string }) {
  return (
    <p className={`mono flex flex-wrap gap-x-4 gap-y-1 text-[0.7rem] uppercase tracking-[0.14em] text-smoke ${className}`}>
      <span className="text-amber">No. {no}</span>
      <span>Batch {batch}</span>
      <span>Poured {poured}</span>
    </p>
  );
}

export function SampleNote({ children = "Sample reviews for this demo store." }: { children?: React.ReactNode }) {
  return <p className="mono text-[0.7rem] uppercase tracking-[0.14em] text-smoke">{children}</p>;
}
