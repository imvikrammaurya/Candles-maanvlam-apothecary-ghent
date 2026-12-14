"use client";
import { useEffect, useMemo, useState } from "react";
import { products, families, collections, type Product } from "@/lib/products";

type Sort = "number" | "price-asc" | "price-desc" | "name" | "throw";
const PRICES = [
  { id: "all", label: "Any price" },
  { id: "48", label: "Apothecary €48" },
  { id: "52", label: "Apothecary €52" },
  { id: "56", label: "Apothecary €56" },
] as const;
const ROOMS = [
  { id: "living", label: "Living room" },
  { id: "bedroom", label: "Bedroom" },
  { id: "study", label: "Study" },
  { id: "bath", label: "Bathroom" },
] as const;

/** Cards arrive pre-rendered from the server; this component only filters, sorts and announces. */
export default function ShopGrid({ cards }: { cards: Record<string, React.ReactNode> }) {
  const [family, setFamily] = useState("all");
  const [col, setCol] = useState("all");
  const [room, setRoom] = useState("all");
  const [price, setPrice] = useState("all");
  const [sort, setSort] = useState<Sort>("number");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = q.get("collection");
    const f = q.get("family");
    if (c && collections.some((x) => x.id === c)) setCol(c);
    if (f && families.includes(f as never)) setFamily(f);
  }, []);

  const list = useMemo(() => {
    const out: Product[] = products.filter(
      (p) => (family === "all" || p.family === family) && (col === "all" || p.collection === col) && (room === "all" || p.rooms.includes(room as never)) && (price === "all" || String(p.base) === price)
    );
    if (sort === "price-asc") out.sort((a, b) => a.base - b.base);
    if (sort === "price-desc") out.sort((a, b) => b.base - a.base);
    if (sort === "name") out.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "throw") out.sort((a, b) => b.throw - a.throw);
    return out;
  }, [family, col, room, price, sort]);

  const active = family !== "all" || col !== "all" || room !== "all" || price !== "all";
  const reset = () => {
    setFamily("all");
    setCol("all");
    setRoom("all");
    setPrice("all");
  };
  const sel = "mono mt-1 h-11 w-full border border-line bg-night-2 px-3 text-xs uppercase tracking-[0.1em] text-parch sm:mt-0 sm:w-auto";

  return (
    <div className="wrap">
      <div className="flex flex-col gap-4 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between">
        <fieldset className="min-w-0">
          <legend className="sr-only">Scent family</legend>
          <div className="no-scrollbar flex gap-1 overflow-x-auto">
            {["all", ...families].map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={family === f}
                onClick={() => setFamily(f)}
                className={`mono min-h-11 shrink-0 px-4 text-xs uppercase tracking-[0.14em] transition-colors ${family === f ? "bg-amber text-night" : "text-parch/85 hover:text-amber-hi"}`}
              >
                {f === "all" ? "All families" : f}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
          <label className="mono text-[0.68rem] uppercase tracking-[0.12em] text-smoke sm:flex sm:items-center sm:gap-2">
            <span>Collection</span>
            <select value={col} onChange={(e) => setCol(e.target.value)} className={sel}>
              <option value="all">All</option>
              {collections.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label className="mono text-[0.68rem] uppercase tracking-[0.12em] text-smoke sm:flex sm:items-center sm:gap-2">
            <span>Room</span>
            <select value={room} onChange={(e) => setRoom(e.target.value)} className={sel}>
              <option value="all">Any room</option>
              {ROOMS.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
            </select>
          </label>
          <label className="mono text-[0.68rem] uppercase tracking-[0.12em] text-smoke sm:flex sm:items-center sm:gap-2">
            <span>Price</span>
            <select value={price} onChange={(e) => setPrice(e.target.value)} className={sel}>
              {PRICES.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
            </select>
          </label>
          <label className="mono text-[0.68rem] uppercase tracking-[0.12em] text-smoke sm:flex sm:items-center sm:gap-2">
            <span>Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={sel}>
              <option value="number">Formula number</option>
              <option value="throw">Strongest throw</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
              <option value="name">Name, A–Z</option>
            </select>
          </label>
        </div>
      </div>
      <h2 className="sr-only">Formulas</h2>
      <p className="mono mt-5 text-xs uppercase tracking-[0.12em] text-smoke" aria-live="polite">
        {list.length} of {products.length} formulas
        {active && (
          <>
            {" · "}
            <button type="button" onClick={reset} className="text-amber underline underline-offset-4">Clear filters</button>
          </>
        )}
      </p>
      {list.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-3xl italic">No formula answers all of that.</p>
          <button type="button" onClick={reset} className="btn btn-amber mt-6">Show all ten</button>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => <li key={p.slug}>{cards[p.slug]}</li>)}
        </ul>
      )}
    </div>
  );
}
