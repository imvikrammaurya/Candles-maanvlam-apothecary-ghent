import type { Metadata } from "next";
import Link from "next/link";
import Picture from "@/components/Picture";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { Breadcrumbs, PageHead } from "@/components/Bits";

export const metadata: Metadata = {
  title: "Candle Care Guide: First Burn, Wick Trimming & Safety",
  description: "How to care for a scented candle: the first-burn rule that prevents tunnelling, trimming the wick to 5 mm, burn times, snuffing without smoke, and candle safety.",
  alternates: { canonical: "/candle-care/" },
};

const rules = [
  { t: "The first burn", d: "Burn long enough for the melt pool to reach the glass all round: about 3 hours for the Apothecary, 2 for the Vial, 3 for the two-wick Cabinet. Wax remembers its first pool; a short first burn causes tunnelling." },
  { t: "Trim the wick", d: "Before every burn, trim the wick to 5 mm with a wick trimmer or nail clippers. A long wick makes a tall, smoky flame and black soot on the glass." },
  { t: "Four hours at most", d: "Never burn for more than four hours in one go. Let the candle cool for two hours before relighting. The glass gets hot; always set it on a heat-proof surface." },
  { t: "Snuff, don't blow", d: "Use a bell snuffer or dip the wick into the melted wax with a tool and straighten it. Blowing spatters wax and fills the room with smoke." },
  { t: "Mind the drafts", d: "Keep the candle away from open windows, fans, radiators and doorways. Drafts make the flame flicker, smoke and burn unevenly." },
  { t: "Stop at 1 cm", d: "Stop burning when 1 cm of wax is left. The base of the glass can overheat and crack. Then clean the jar and bring it to the shop for a refill." },
];

const safety = [
  "Never leave a burning candle unattended, and never fall asleep with one lit.",
  "Keep candles out of reach of children and pets, and at least 30 cm from anything that can burn: curtains, shelves, books, dried flowers.",
  "Place candles at least 10 cm apart so they do not melt each other.",
  "Do not move a candle while it is lit or while the wax is liquid.",
  "If the flame gets too high or smokes repeatedly, put it out, let it cool, trim the wick and check for drafts.",
  "Ventilate small rooms. People with asthma or scent sensitivities, and some pets (especially birds), can react to any fragranced product.",
];

const howTo = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to burn a scented candle for the first time",
  description: "The first-burn method that prevents candle tunnelling.",
  totalTime: "PT3H",
  supply: [{ "@type": "HowToSupply", name: "Scented candle in a glass jar" }],
  tool: [{ "@type": "HowToTool", name: "Wick trimmer" }, { "@type": "HowToTool", name: "Long matches" }, { "@type": "HowToTool", name: "Bell snuffer" }],
  step: rules.slice(0, 4).map((r, i) => ({ "@type": "HowToStep", position: i + 1, name: r.t, text: r.d })),
  publisher: { "@type": "Organization", name: site.legalName },
};

export default function CandleCare() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Candle care", href: "/candle-care/" }]} />
      <JsonLd data={howTo} />
      <PageHead folio="07" kicker="Candle care · instructions for use" title={<>How to make a candle <em className="glow-text">last</em> its fifty hours.</>} intro="Six rules, in the order they matter. Follow the first one and most candle problems never happen." />

      <section className="wrap grid gap-12 lg:grid-cols-[1.3fr_1fr]" aria-labelledby="rules-h">
        <div>
          <h2 id="rules-h" className="sr-only">Six rules for burning a candle</h2>
          <ol className="border-t border-line">
            {rules.map((r, i) => (
              <li key={r.t} className="grid gap-2 border-b border-line py-7 sm:grid-cols-[4rem_1fr]">
                <span className="mono text-2xl text-amber">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-2xl">{r.t}</h3>
                  <p className="mt-2 text-parch/85">{r.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <aside className="self-start lg:sticky lg:top-28">
          <div className="overflow-hidden border border-line">
            <Picture name="smoke-wax" priority sizes="(min-width: 1024px) 36vw, 92vw" ratio={4 / 3} />
          </div>
          <div className="label mt-6 p-6">
            <p className="kicker">Quick answer</p>
            <p className="mt-2 text-lg">How long should the first burn of a candle be?</p>
            <p className="mt-2 text-parch/85">Roughly one hour for every 2.5 cm of jar diameter, so about three hours for an 8 cm jar, until the melted wax reaches the glass all the way round.</p>
            <Link href="/journal/why-candles-tunnel/" className="mono mt-4 inline-block text-xs uppercase tracking-[0.12em] text-amber underline underline-offset-4">Why candles tunnel →</Link>
          </div>
        </aside>
      </section>

      <section className="wrap mt-20" aria-labelledby="safe-h">
        <div className="border border-oxblood-2/60 bg-oxblood/15 p-7 md:p-10">
          <p className="kicker !text-amber">Fire safety</p>
          <h2 id="safe-h" className="serif-md mt-2">Candle safety, plainly</h2>
          <ul className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
            {safety.map((s) => (
              <li key={s} className="flex gap-3 text-parch/90">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-smoke">In a fire emergency in Belgium or anywhere in the EU, call 112.</p>
        </div>
      </section>
    </>
  );
}
