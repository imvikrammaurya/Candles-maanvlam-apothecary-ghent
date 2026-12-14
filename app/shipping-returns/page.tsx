import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, PageHead } from "@/components/Bits";

export const metadata: Metadata = {
  title: "Shipping & Returns | Candles Shipped from Ghent",
  description: "Maanvlam shipping rates and times from Ghent to Belgium, the Netherlands, Luxembourg, the EU, the UK and Switzerland, plus our 30-day returns and breakage policy.",
  alternates: { canonical: "/shipping-returns/" },
};

const rates = [
  ["Belgium, Netherlands, Luxembourg", "1–3 working days", "€6.90 · free over €80"],
  ["France, Germany", "2–4 working days", "€9.90 · free over €120"],
  ["Rest of the EU", "3–6 working days", "€12.90 · free over €150"],
  ["United Kingdom, Switzerland, Norway", "4–8 working days", "€19.90 · duties may apply"],
  ["Click & collect, Kraanlei", "Ready next opening day", "Free"],
];

export default function Shipping() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Shipping & returns", href: "/shipping-returns/" }]} />
      <PageHead folio="11" kicker="Dispatch & returns" title={<>Wrapped in <em className="glow-text">black tissue,</em> sent the next day.</>} intro="Orders placed before 14:00 on a working day leave Patershol the same evening. Everything ships in recycled card with paper padding, no plastic." />
      <div className="wrap max-w-5xl space-y-16">
        <section aria-labelledby="rates-h">
          <h2 id="rates-h" className="serif-md">Rates and delivery times</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[34rem] text-left">
              <thead className="mono text-[0.68rem] uppercase tracking-[0.14em] text-brass">
                <tr className="border-b border-line"><th scope="col" className="py-3 pr-4 font-normal">Destination</th><th scope="col" className="py-3 pr-4 font-normal">Delivery</th><th scope="col" className="py-3 font-normal">Cost</th></tr>
              </thead>
              <tbody>
                {rates.map(([d, t, c]) => (
                  <tr key={d} className="border-b border-line-soft"><th scope="row" className="py-4 pr-4 font-normal">{d}</th><td className="mono py-4 pr-4 text-sm text-parch/85">{t}</td><td className="mono py-4 text-sm text-amber-hi">{c}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-smoke">Ritual boxes always ship free within the Benelux.</p>
        </section>
        <section aria-labelledby="ret-h" className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 id="ret-h" className="serif-md">Returns</h2>
            <p className="mt-4 text-parch/85">Unlit candles in their original packaging can be returned within 30 days of delivery for a full refund. Under EU consumer law you also have 14 days to withdraw from any online order without giving a reason. Email us your order number and we send a return label (free in Belgium; €6.90 deducted elsewhere).</p>
            <p className="mt-4 text-parch/85">For hygiene and safety reasons we cannot take back candles that have been lit, unless they are faulty.</p>
          </div>
          <div>
            <h2 className="serif-md">Breakages &amp; faults</h2>
            <p className="mt-4 text-parch/85">Glass occasionally breaks in transit. Send a photo within 7 days and we will reship at no cost. If a candle tunnels or smokes even after a correct first burn, tell us the batch number on the base: we keep a log of every pour and will replace it.</p>
            <Link href="/contact/" className="btn btn-ghost mt-6">Contact the apothecary</Link>
          </div>
        </section>
      </div>
    </>
  );
}
