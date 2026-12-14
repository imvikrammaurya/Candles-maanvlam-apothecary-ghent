import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { collections, products } from "@/lib/products";
import { site } from "@/lib/site";
import Picture from "@/components/Picture";
import ProductCard from "@/components/ProductCard";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Bits";

export const dynamicParams = false;
export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.id }));
}
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = collections.find((x) => x.id === slug);
  if (!c) return {};
  return {
    title: `${c.name} Candle Collection | ${c.sub}`,
    description: `${c.intro} Hand-poured in Ghent from rapeseed and beeswax.`,
    alternates: { canonical: `/collections/${c.id}/` },
    openGraph: { images: [{ url: `/images/${c.image}-1200.webp` }] },
  };
}

export default async function Collection({ params }: Props) {
  const { slug } = await params;
  const c = collections.find((x) => x.id === slug);
  if (!c) notFound();
  const items = products.filter((p) => p.collection === c.id);
  const others = collections.filter((x) => x.id !== c.id);
  return (
    <>
      <Breadcrumbs items={[{ name: "Collections", href: "/collections/" }, { name: c.name, href: `/collections/${c.id}/` }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${c.name} candle collection`,
          description: c.intro,
          url: `${site.url}/collections/${c.id}/`,
          mainEntity: { "@type": "ItemList", itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/shop/${p.slug}/`, name: `No. ${p.no} ${p.name}` })) },
        }}
      />
      <header className="relative mt-6 overflow-hidden border-y border-line">
        <div className="absolute inset-0">
          <Picture name={c.image} priority sizes="100vw" ratio={16 / 7} imgClassName="h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-night via-night/80 to-night/20" />
        </div>
        <div className="wrap relative py-20 md:py-28">
          <p className="kicker">{c.season} · {c.kicker}</p>
          <h1 className="display mt-4">{c.name}</h1>
          <p className="mt-6 max-w-2xl text-lg text-parch/90">{c.long}</p>
        </div>
      </header>
      <section className="wrap py-20" aria-labelledby="in-h">
        <h2 id="in-h" className="serif-md">{items.length} formulas in this drawer</h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {items.map((p) => (
            <li key={p.slug}><ProductCard p={p} /></li>
          ))}
        </ul>
      </section>
      <nav aria-label="Other collections" className="wrap grid gap-4 md:grid-cols-2">
        {others.map((o) => (
          <Link key={o.id} href={`/collections/${o.id}/`} className="label group flex items-center justify-between p-6 hover:border-amber">
            <span>
              <span className="kicker">Next drawer</span>
              <span className="mt-1 block text-3xl group-hover:text-amber-hi">{o.name}</span>
            </span>
            <span aria-hidden="true" className="text-2xl text-amber">→</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
