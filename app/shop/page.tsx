import type { Metadata } from "next";
import { products } from "@/lib/products";
import { site } from "@/lib/site";
import ProductCard from "@/components/ProductCard";
import ShopGrid from "@/components/ShopGrid";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, PageHead } from "@/components/Bits";

export const metadata: Metadata = {
  title: "Shop Hand-Poured Scented Candles | The Formulary",
  description: "All ten Maanvlam candle formulas: hand-poured rapeseed and beeswax candles in smoked glass from Ghent. Filter by scent family, collection, room and price. From €24.",
  alternates: { canonical: "/shop/" },
};

export default function Shop() {
  const cards = Object.fromEntries(products.map((p, i) => [p.slug, <ProductCard key={p.slug} p={p} priority={i < 2} />]));
  return (
    <>
      <Breadcrumbs items={[{ name: "Formulary", href: "/shop/" }]} />
      <PageHead folio="02" kicker="The formulary · shop all" title={<>Ten formulas. <em className="glow-text">Never</em> reformulated.</>} intro="Each candle is a fixed, numbered recipe, poured in small batches into smoked glass. Three vessels: the Vial (80 g), the Apothecary (220 g) and the two-wick Cabinet (450 g)." />
      <ShopGrid cards={cards} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Maanvlam candle formulary",
          itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/shop/${p.slug}/`, name: `No. ${p.no} ${p.name}` })),
        }}
      />
    </>
  );
}
