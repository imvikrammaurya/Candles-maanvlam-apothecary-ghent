import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { Breadcrumbs, PageHead } from "@/components/Bits";

export const metadata: Metadata = {
  title: "Terms of Sale",
  description: "Terms of sale for Maanvlam candles: prices incl. Belgian VAT, orders, delivery, the 14-day right of withdrawal, warranty and candle safety.",
  alternates: { canonical: "/terms/" },
};

export default function Terms() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Terms", href: "/terms/" }]} />
      <PageHead folio="14" kicker="Legal" title="Terms of sale" intro="Last updated 10 December 2026. Template text for a demo store: have it reviewed by a lawyer before launch." />
      <div className="prose-night wrap max-w-3xl">
        <h2>1. The seller</h2>
        <p>{site.legalName}, {site.street}, {site.postalCode} {site.cityLocal}, Belgium. Email {site.email}, telephone {site.phone}. VAT number to be added at launch.</p>
        <h2>2. Prices</h2>
        <p>All prices are in euros and include 21% Belgian VAT. Shipping costs are shown in the bag before you order and on the <Link href="/shipping-returns/">shipping page</Link>.</p>
        <h2>3. Orders</h2>
        <p>This website is a demonstration store: no payment is taken and an emailed order is a request, not a contract. At launch, a contract is formed when we confirm your paid order by email.</p>
        <h2>4. Right of withdrawal</h2>
        <p>You may withdraw from an online purchase within 14 days of delivery without giving a reason. Lit candles cannot be returned unless faulty. See <Link href="/shipping-returns/">returns</Link>.</p>
        <h2>5. Warranty</h2>
        <p>The legal two-year guarantee of conformity applies. Natural waxes may frost or show small surface marks; this is not a defect.</p>
        <h2>6. Safety</h2>
        <p>Candles are an open flame. Follow the <Link href="/candle-care/">care and safety guide</Link> and the label on each jar. We are not liable for damage caused by misuse, within the limits of the law.</p>
        <h2>7. Law</h2>
        <p>Belgian law applies. Disputes go to the courts of Ghent, without prejudice to your rights as an EU consumer.</p>
      </div>
    </>
  );
}
