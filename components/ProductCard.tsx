import Link from "next/link";
import type { Product } from "@/lib/products";
import { eur } from "@/lib/site";
import Picture from "./Picture";
import QuickAdd from "./QuickAdd";

/** Apothecary label card: photo in a smoked-glass frame, a paper label with number, latin name and batch. */
export default function ProductCard({ p, priority = false, sizes = "(min-width: 1280px) 22rem, (min-width: 1024px) 30vw, 46vw" }: { p: Product; priority?: boolean; sizes?: string }) {
  return (
    <article className="group relative">
      <div className="relative overflow-hidden border border-line-soft bg-night-2">
        <Link href={`/shop/${p.slug}/`} tabIndex={-1} aria-hidden="true" className="block">
          <Picture name={p.images[0]} sizes={sizes} ratio={4 / 5} priority={priority} alt="" imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06] group-hover:rotate-[0.6deg]" />
        </Link>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-transparent" />
        <span className="mono absolute left-3 top-3 text-[0.68rem] uppercase tracking-[0.16em] text-amber-hi">No. {p.no}</span>
        {(p.bestseller || p.isNew) && (
          <span className="mono absolute right-3 top-3 hidden border border-amber/60 sm:block bg-night/70 px-2 py-0.5 text-[0.62rem] uppercase tracking-[0.16em] text-amber-hi">{p.isNew ? "New batch" : "Bestseller"}</span>
        )}
        <QuickAdd slug={p.slug} name={`No. ${p.no} ${p.name}`} image={p.images[0]} price={p.base} />
      </div>
      <div className="label mx-2 -mt-6 bg-[#211a1c] px-4 pb-4 pt-5 text-center transition-transform duration-500 group-hover:-translate-y-1 sm:mx-4">
        <p className="mono text-[0.64rem] uppercase tracking-[0.18em] text-brass">{p.latin}</p>
        <h3 className="mt-1 text-xl leading-tight md:text-2xl">
          <Link href={`/shop/${p.slug}/`} className="hover:text-amber-hi">{p.name}</Link>
        </h3>
        <p className="mt-1 hidden text-sm text-parch/80 sm:block">{p.short}</p>
        <p className="mono mt-2 text-xs text-smoke">from {eur(24)} · Apothecary {eur(p.base)}</p>
      </div>
    </article>
  );
}
