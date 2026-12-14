import type { Metadata } from "next";
import Link from "next/link";
import { faqs } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, PageHead } from "@/components/Bits";

export const metadata: Metadata = {
  title: "Candle FAQ: Wax, Burn Time, Shipping & Refills",
  description: "Answers about Maanvlam candles: rapeseed and beeswax, numbered formulas, burn times per size, shipping from Ghent across the EU, refills, and safety around pets.",
  alternates: { canonical: "/faq/" },
};

export default function Faq() {
  return (
    <>
      <Breadcrumbs items={[{ name: "FAQ", href: "/faq/" }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHead folio="10" kicker="Questions at the counter" title={<>Frequently <em className="glow-text">asked</em>, plainly answered.</>} />
      <div className="wrap max-w-4xl">
        <div className="border-t border-line">
          {faqs.map((f, i) => (
            <details key={f.q} className="group border-b border-line" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-baseline gap-5 py-6 text-2xl marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="mono text-sm text-brass">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 group-open:text-amber-hi">{f.q}</span>
                <span aria-hidden="true" className="mono text-amber transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-7 pl-10 text-lg text-parch/85">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-10 text-parch/85">
          Still curious? See <Link href="/shipping-returns/" className="text-amber-hi underline underline-offset-4">shipping &amp; returns</Link>, the <Link href="/candle-care/" className="text-amber-hi underline underline-offset-4">care guide</Link>, or <Link href="/contact/" className="text-amber-hi underline underline-offset-4">write to the apothecary</Link>.
        </p>
      </div>
    </>
  );
}
