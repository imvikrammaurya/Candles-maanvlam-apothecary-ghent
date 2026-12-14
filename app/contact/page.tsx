import type { Metadata } from "next";
import { site } from "@/lib/site";
import MailForm from "@/components/MailForm";
import { Breadcrumbs, PageHead } from "@/components/Bits";

export const metadata: Metadata = {
  title: "Contact & Visit Our Candle Shop in Patershol, Ghent",
  description: "Visit the Maanvlam candle counter at Kraanlei 31 in Patershol, Ghent, open Wednesday to Sunday from the afternoon into the evening. Directions, hours, phone and email.",
  alternates: { canonical: "/contact/" },
};

export default function Contact() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Contact", href: "/contact/" }]} />
      <PageHead folio="12" kicker="Contact & visit" title={<>The light is on at <em className="glow-text">Kraanlei 31.</em></>} intro="A narrow brick house on the water in Patershol, a two-minute walk from the Gravensteen. Look for the crescent moon over the door." />
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-8">
          {/* stylised night map of Patershol: river, Gravensteen, the shop */}
          <figure className="label overflow-hidden p-2">
            <svg viewBox="0 0 400 300" className="h-auto w-full" role="img" aria-labelledby="map-t">
              <title id="map-t">Stylised map: Maanvlam on the Kraanlei, beside the River Leie, a short walk east of the Gravensteen castle</title>
              <rect width="400" height="300" fill="#140f12" />
              <path d="M-10 210 C 80 190, 150 230, 230 205 S 360 170, 410 190 L410 230 C 350 215, 300 250, 230 245 S 90 230, -10 250 Z" fill="#1f2a36" />
              <text x="40" y="240" fill="#7d8ea0" fontSize="11" fontFamily="var(--font-mono)">RIVER LEIE</text>
              {[[30, 40, 70, 50], [120, 30, 60, 70], [200, 50, 80, 50], [300, 30, 70, 60], [40, 110, 90, 60], [150, 120, 70, 50], [240, 120, 60, 45], [320, 110, 60, 50]].map(([x, y, w, h], i) => (
                <rect key={i} x={x} y={y} width={w} height={h} fill="#211a1d" stroke="rgba(199,154,91,.25)" />
              ))}
              <path d="M0 95 H400 M0 185 H400 M110 0 V190 M225 0 V190 M310 0 V190" stroke="rgba(239,229,211,.12)" strokeWidth="6" />
              <g transform="translate(60 128)">
                <rect x="-18" y="-14" width="36" height="28" fill="none" stroke="#c79a5b" strokeWidth="1.5" />
                <text x="0" y="30" textAnchor="middle" fill="#c79a5b" fontSize="10" fontFamily="var(--font-mono)">GRAVENSTEEN</text>
              </g>
              <circle cx="262" cy="185" r="40" fill="url(#g)" />
              <defs>
                <radialGradient id="g"><stop offset="0" stopColor="#f6c27a" stopOpacity=".6" /><stop offset="1" stopColor="#e9a54c" stopOpacity="0" /></radialGradient>
              </defs>
              <circle cx="262" cy="185" r="6" fill="#e9a54c" />
              <text x="274" y="172" fill="#efe5d3" fontSize="13" fontFamily="var(--font-serif)">Maanvlam</text>
              <text x="274" y="160" fill="#b7a995" fontSize="9" fontFamily="var(--font-mono)">KRAANLEI 31</text>
              <text x="150" y="88" fill="#b7a995" fontSize="9" fontFamily="var(--font-mono)">PATERSHOL</text>
            </svg>
            <figcaption className="mono px-3 pb-2 pt-3 text-xs text-smoke">Tram 1 to Gravensteen, then 2 minutes on foot along the water.</figcaption>
          </figure>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="kicker">Address</h2>
              <address className="mt-3 text-lg not-italic">
                {site.name}<br />{site.street}<br />{site.postalCode} {site.cityLocal}, Belgium
              </address>
              <a className="mono mt-3 inline-block text-xs uppercase tracking-[0.12em] text-amber underline underline-offset-4" href={`https://www.openstreetmap.org/?mlat=${site.geo.lat}&mlon=${site.geo.lng}#map=17/${site.geo.lat}/${site.geo.lng}`} rel="noopener" target="_blank">Open in OpenStreetMap</a>
            </div>
            <div>
              <h2 className="kicker">Counter hours</h2>
              <dl className="mono mt-3 space-y-1 text-sm">
                {site.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-3"><dt className="text-smoke">{h.days}</dt><dd>{h.time}</dd></div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className="kicker">Telephone</h2>
              <a href={`tel:${site.phoneHref}`} className="mt-3 block text-lg hover:text-amber-hi">{site.phone}</a>
            </div>
            <div>
              <h2 className="kicker">Email</h2>
              <a href={`mailto:${site.email}`} className="mt-3 block break-all text-lg hover:text-amber-hi">{site.email}</a>
            </div>
          </div>
        </div>
        <section aria-labelledby="form-h" className="label self-start p-6 md:p-8">
          <h2 id="form-h" className="text-3xl">Write to the apothecary</h2>
          <p className="mt-2 text-smoke">Questions about a formula, an order or a refill. Your email app opens with the message ready.</p>
          <div className="mt-6">
            <MailForm
              to={site.email}
              subject="Message from maanvlam website"
              submitLabel="Write the message"
              note="We reply within one working day, usually in the evening."
              fields={[
                { name: "name", label: "Name", required: true, autoComplete: "name" },
                { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                { name: "topic", label: "About", type: "select", options: ["A formula", "My order", "Refills", "Gift / ritual box", "Press", "Something else"] },
                { name: "order", label: "Order or batch number (optional)" },
                { name: "msg", label: "Message", type: "textarea", required: true },
              ]}
            />
          </div>
        </section>
      </div>
    </>
  );
}
