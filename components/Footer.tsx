import Link from "next/link";
import { footerNav, site } from "@/lib/site";
import { MoonMark } from "./Bits";
import Newsletter from "./Newsletter";

export default function Footer() {
  return (
    <footer className="mt-28 border-t border-line bg-night-2/70">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <div className="flex items-center gap-3">
            <MoonMark className="h-10 w-10 text-parch" />
            <p className="text-3xl tracking-[0.08em]">MAANVLAM</p>
          </div>
          <p className="mt-4 max-w-sm text-parch/80">Numbered candle formulas, poured after dark in {site.district}, {site.city}. Every batch logged by hand since {site.founded}.</p>
          <Newsletter />
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {Object.entries(footerNav).map(([h, links]) => (
            <nav key={h} aria-label={h}>
              <h2 className="kicker">{h}</h2>
              <ul className="mt-4 space-y-2.5">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-parch/85 hover:text-amber-hi hover:underline hover:underline-offset-4">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-line-soft">
        <div className="wrap mono flex flex-col gap-3 py-6 text-[0.72rem] uppercase tracking-[0.12em] text-smoke md:flex-row md:items-center md:justify-between">
          <address className="not-italic">
            {site.street}, {site.postalCode} {site.cityLocal} · <a href={`tel:${site.phoneHref}`} className="hover:text-amber-hi">{site.phone}</a> · <a href={`mailto:${site.email}`} className="hover:text-amber-hi">{site.email}</a>
          </address>
          <p>© 2026 {site.legalName} · Demo store, prices incl. 21% VAT · Website by Vooklu</p>
        </div>
      </div>
    </footer>
  );
}
