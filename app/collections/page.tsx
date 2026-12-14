import type { Metadata } from "next";
import Link from "next/link";
import { collections, products } from "@/lib/products";
import Picture from "@/components/Picture";
import { Breadcrumbs, PageHead } from "@/components/Bits";

export const metadata: Metadata = {
  title: "Candle Collections: Nocturnes, Pharmacopoeia & Smoke Room",
  description: "Three Maanvlam candle collections from Ghent: the seasonal Nocturnes for winter, the Pharmacopoeia core formulary, and the leather-and-smoke Smoke Room.",
  alternates: { canonical: "/collections/" },
};

export default function Collections() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Collections", href: "/collections/" }]} />
      <PageHead folio="03" kicker="The cabinet · three drawers" title={<>One seasonal drawer. <em className="glow-text">Two</em> that never close.</>} intro="Nocturnes is poured only from November to Candlemas. The Pharmacopoeia and the Smoke Room are always on the shelf." />
      <div className="wrap space-y-24">
        {collections.map((c, i) => {
          const items = products.filter((p) => p.collection === c.id);
          return (
            <section key={c.id} aria-labelledby={`c-${c.id}`} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div data-mask className="overflow-hidden border border-line">
                <Picture name={c.image} sizes="(min-width: 1024px) 45vw, 92vw" ratio={5 / 4} priority={i === 0} />
              </div>
              <div>
                <p className="mono text-sm text-brass">Drawer {String.fromCharCode(65 + i)} · {c.season}</p>
                <h2 id={`c-${c.id}`} className="serif-lg mt-3">{c.name}</h2>
                <p className="mono mt-2 text-xs uppercase tracking-[0.14em] text-amber">{c.sub} · {c.kicker}</p>
                <p className="mt-5 text-lg text-parch/85">{c.intro}</p>
                <ul className="mono mt-6 space-y-1 text-sm text-parch/85">
                  {items.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/shop/${p.slug}/`} className="hover:text-amber-hi"><span className="text-brass">No. {p.no}</span> · {p.name}</Link>
                    </li>
                  ))}
                </ul>
                <Link href={`/collections/${c.id}/`} className="btn btn-ghost mt-8">Open the {c.name} drawer</Link>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
