import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, sizes, collections, bySlug } from "@/lib/products";
import { site, eur } from "@/lib/site";
import Picture from "@/components/Picture";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import Vials from "@/components/Vials";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, LabelStrip, Stars, SampleNote } from "@/components/Bits";

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `No. ${p.no} ${p.name} Scented Candle`;
  const description = `${p.short} A hand-poured rapeseed and beeswax candle in ${p.glass.toLowerCase()}, made in Ghent. ${p.throw >= 4 ? "Strong scent throw." : "Soft scent throw."} From €24.`;
  return {
    title,
    description,
    alternates: { canonical: `/shop/${p.slug}/` },
    openGraph: { title: `${title} | Maanvlam`, description, images: [{ url: `/images/${p.images[0]}-1200.webp` }] },
  };
}

const TIERS = [
  ["top", "Top", 38],
  ["heart", "Heart", 62],
  ["base", "Base", 84],
] as const;

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const v = sizes(p.base);
  const col = collections.find((c) => c.id === p.collection)!;
  const avg = p.reviews.reduce((a, r) => a + r.rating, 0) / p.reviews.length;
  const vials = TIERS.flatMap(([k, label, fill]) =>
    p.notes[k].map(([name, color]) => ({
      name,
      color,
      tier: label,
      fill,
      detail:
        k === "top"
          ? `A top note: the first thing you smell when the jar is opened, and in the first minutes of the burn.`
          : k === "heart"
            ? `A heart note: the character of No. ${p.no}, carrying most of the burn once the melt pool forms.`
            : `A base note: the heaviest materials, which fill the room and linger after the flame is out.`,
    }))
  );
  return (
    <>
      <Breadcrumbs items={[{ name: "Formulary", href: "/shop/" }, { name: `No. ${p.no} ${p.name}`, href: `/shop/${p.slug}/` }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: `No. ${p.no} ${p.name}`,
          description: `${p.short} ${p.story}`,
          image: p.images.map((i) => `${site.url}/images/${i}-1200.webp`),
          sku: `MV-${p.no}`,
          brand: { "@type": "Brand", name: site.name },
          category: "Scented candles",
          material: `Rapeseed wax, beeswax, cotton-paper wick, ${p.glass.toLowerCase()}`,
          offers: v.map((x) => ({
            "@type": "Offer",
            name: `${x.label} ${x.weight}`,
            price: x.price.toFixed(2),
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
            url: `${site.url}/shop/${p.slug}/`,
            seller: { "@id": `${site.url}/#org` },
          })),
          aggregateRating: { "@type": "AggregateRating", ratingValue: avg.toFixed(1), reviewCount: p.reviews.length },
          review: p.reviews.map((r) => ({ "@type": "Review", author: { "@type": "Person", name: r.name }, reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 }, reviewBody: r.text })),
        }}
      />

      <section className="wrap grid gap-10 pb-16 pt-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        {/* gallery: a tall main plate and two small specimens */}
        <div className="grid grid-cols-2 gap-3 self-start lg:sticky lg:top-28">
          <div className="col-span-2 overflow-hidden border border-line">
            <Picture name={p.images[0]} priority sizes="(min-width: 1024px) 50vw, 92vw" ratio={4 / 5} alt={`No. ${p.no} ${p.name} candle burning in ${p.glass.toLowerCase()}`} imgClassName="h-full w-full object-cover transition-transform duration-[1.4s] hover:scale-105" />
          </div>
          {p.images.slice(1).map((im) => (
            <div key={im} className="overflow-hidden border border-line">
              <Picture name={im} sizes="(min-width: 1024px) 25vw, 46vw" ratio={1} imgClassName="h-full w-full object-cover transition-transform duration-[1.4s] hover:scale-105" />
            </div>
          ))}
        </div>

        <div>
          <LabelStrip no={p.no} batch={p.batch} poured={p.poured} />
          <h1 className="serif-lg mt-4">{p.name}</h1>
          <p className="mono mt-2 text-sm uppercase tracking-[0.16em] text-amber">{p.latin}</p>
          <div className="mt-4 flex items-center gap-3">
            <Stars value={avg} />
            <a href="#reviews" className="mono text-xs text-smoke underline underline-offset-4">{p.reviews.length} sample reviews</a>
          </div>
          <p className="mt-6 text-xl leading-relaxed text-parch/90">{p.short}</p>
          <p className="mt-4 text-parch/80">{p.story}</p>

          <AddToCart slug={p.slug} name={`No. ${p.no} ${p.name}`} image={p.images[0]} variants={v} />
          <p className="mono mt-4 text-xs uppercase tracking-[0.12em] text-smoke">Free delivery in BE, NL &amp; LU over {eur(site.freeShippingThreshold)} · dispatched in 1–2 days</p>

          <dl className="label mt-10 grid grid-cols-2 gap-x-6 gap-y-4 p-6 text-sm">
            {[
              ["Wax", "Rapeseed + " + (p.slug === "beeswax-myrrh" ? "25%" : "15%") + " Ghent beeswax"],
              ["Wick", "Braided cotton-paper"],
              ["Vessel", p.glass],
              ["Scent throw", `${"●".repeat(p.throw)}${"○".repeat(5 - p.throw)}`],
              ["Best lit at", p.hour],
              ["Family", p.family],
            ].map(([k, val]) => (
              <div key={k}>
                <dt className="mono text-[0.64rem] uppercase tracking-[0.16em] text-brass">{k}</dt>
                <dd className="mt-1">{val}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 border-l-2 border-amber/60 pl-5">
            <p className="mono text-[0.64rem] uppercase tracking-[0.16em] text-brass">Perfumer&apos;s lab note</p>
            <p className="mono mt-2 text-sm leading-relaxed text-parch/85">{p.lab}</p>
          </div>
          <p className="mt-6 text-sm text-parch/80">
            Part of <Link href={`/collections/${col.id}/`} className="text-amber-hi underline underline-offset-4">{col.name}</Link>. Before the first burn, read the <Link href="/candle-care/" className="text-amber-hi underline underline-offset-4">candle care guide</Link>.
          </p>
        </div>
      </section>

      <section className="wrap py-16" aria-labelledby="notes-h">
        <div className="mx-auto max-w-3xl text-center">
          <p className="kicker">The formula</p>
          <h2 id="notes-h" className="serif-md mt-3">The notes of No. {p.no}, top to base</h2>
        </div>
        <Vials label={`Scent notes of ${p.name}`} items={vials} />
      </section>

      <section id="reviews" className="wrap py-16" aria-labelledby="rev-h">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="rev-h" className="serif-md">Patient notes</h2>
          <SampleNote />
        </div>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {p.reviews.map((r) => (
            <li key={r.name} className="label p-6">
              <Stars value={r.rating} />
              <blockquote className="mt-3 text-lg italic">“{r.text}”</blockquote>
              <p className="mono mt-3 text-xs text-smoke">{r.name} · {r.city}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap py-16" aria-labelledby="pair-h">
        <p className="kicker">Pairs well with</p>
        <h2 id="pair-h" className="serif-md mt-3">Burn these on the next nights</h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {p.pairs.map((s) => (
            <li key={s}><ProductCard p={bySlug(s)} /></li>
          ))}
        </ul>
      </section>
    </>
  );
}
