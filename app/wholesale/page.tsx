import type { Metadata } from "next";
import { site } from "@/lib/site";
import MailForm from "@/components/MailForm";
import { Breadcrumbs, PageHead } from "@/components/Bits";

export const metadata: Metadata = {
  title: "Wholesale Candles & Stockists in Belgium and the EU",
  description: "Stock Maanvlam hand-poured candles from Ghent: wholesale terms for shops, hotels and restaurants, minimums, lead times, and current stockists in Belgium, the Netherlands and beyond.",
  alternates: { canonical: "/wholesale/" },
};

const stockists = [
  ["Ghent", "Maanvlam counter, Kraanlei 31 (our own shop)"],
  ["Antwerp", "A concept store on the Kloosterstraat (sample stockist)"],
  ["Brussels", "A design bookshop in the Marolles (sample stockist)"],
  ["Bruges", "A boutique hotel near the Burg, in-room candles (sample)"],
  ["Amsterdam", "A perfumery in the Jordaan (sample stockist)"],
  ["Lille", "An interiors shop in Vieux-Lille (sample stockist)"],
];

export default function Wholesale() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Wholesale", href: "/wholesale/" }]} />
      <PageHead folio="09" kicker="Wholesale & stockists" title={<>For shops, hotels and <em className="glow-text">late</em> restaurants.</>} intro="We supply a small number of independent stockists who can tell a customer what is in the jar. If that sounds like you, write to us." />
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-10">
          <section aria-labelledby="terms-h">
            <h2 id="terms-h" className="serif-md">Terms at a glance</h2>
            <dl className="mono mt-6 divide-y divide-line-soft border-y border-line-soft text-sm">
              {[
                ["First order", "€450 ex. VAT, any mix of formulas"],
                ["Reorders", "€250 ex. VAT"],
                ["Margin", "Wholesale at 50% of retail"],
                ["Lead time", "10–14 days (we pour to order)"],
                ["Testers", "One tester per formula on first order, free"],
                ["Hospitality", "Unscented and custom-scented formats on request"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-3"><dt className="text-smoke">{k}</dt><dd className="text-right">{v}</dd></div>
              ))}
            </dl>
          </section>
          <section aria-labelledby="stock-h">
            <h2 id="stock-h" className="serif-md">Where to find us</h2>
            <ul className="mt-6 space-y-3">
              {stockists.map(([c, s]) => (
                <li key={c} className="flex gap-4"><span className="mono w-24 shrink-0 text-sm text-amber">{c}</span><span className="text-parch/85">{s}</span></li>
              ))}
            </ul>
            <p className="mono mt-4 text-xs text-smoke">Stockists other than our own shop are sample entries for this demo store.</p>
          </section>
        </div>
        <section aria-labelledby="ws-form" className="label self-start p-6 md:p-8">
          <h2 id="ws-form" className="text-3xl">Trade enquiry</h2>
          <p className="mt-2 text-smoke">Your email app opens with this filled in. We answer within two working days.</p>
          <div className="mt-6">
            <MailForm
              to={site.wholesaleEmail}
              subject="Wholesale enquiry"
              submitLabel="Write the enquiry"
              fields={[
                { name: "name", label: "Your name", required: true, autoComplete: "name" },
                { name: "business", label: "Business name", required: true, autoComplete: "organization" },
                { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                { name: "city", label: "City & country", required: true },
                { name: "type", label: "Type of business", type: "select", options: ["Shop / concept store", "Hotel", "Restaurant or bar", "Spa", "Corporate gifting", "Other"] },
                { name: "web", label: "Website or Instagram" },
                { name: "msg", label: "Tell us about your space", type: "textarea" },
              ]}
            />
          </div>
        </section>
      </div>
    </>
  );
}
