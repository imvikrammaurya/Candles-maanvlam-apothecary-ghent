import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import Picture from "@/components/Picture";
import { Breadcrumbs, PageHead } from "@/components/Bits";

export const metadata: Metadata = {
  title: "Our Story & Candle Lab in Patershol, Ghent",
  description: "How Maanvlam makes candles: a former pharmacist's numbered formulas, Belgian rapeseed and Ghent beeswax, smoked glass from Wallonia, and night pours in Patershol.",
  alternates: { canonical: "/our-story/" },
};

const steps = [
  { t: "Weigh", d: "Every fragrance material is weighed on a pharmacy balance to a tenth of a gram, then rested for at least two weeks so the blend settles. Some, like the oud accord in No. 01, rest for six.", img: "vials" as const },
  { t: "Melt", d: "Belgian rapeseed wax and Bourgoyen beeswax melt together in a copper bain-marie to 82°C. The fragrance goes in at 75°C and is stirred by hand for two full minutes.", img: "melted-wax" as const },
  { t: "Pour", d: "We pour on Monday and Tuesday nights, when the shop is shut and the old house is cool. Each jar is filled by hand, the wick centred with a brass bar, the batch number written on the base.", img: "amber-bowl" as const },
  { t: "Cure", d: "Candles cure on the rack for fourteen days before they are sold. The scent binds into the wax, and the throw roughly doubles. Every batch is test-burned for four hours before it ships.", img: "tapers-glow" as const },
];

export default function OurStory() {
  return (
    <>
      <Breadcrumbs items={[{ name: "The Apothecary", href: "/our-story/" }]} />
      <PageHead folio="06" kicker="Our story · the apothecary on Kraanlei" title={<>A pharmacist, a cellar and <em className="glow-text">ten</em> formulas.</>} intro={`Maanvlam means "moon flame" in Dutch. It began in ${site.founded}, in a Patershol attic, with a notebook and a pharmacy balance.`} />

      <section className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20" aria-labelledby="st-h">
        <div data-mask className="overflow-hidden border border-line">
          <Picture name="window-pillar" priority sizes="(min-width: 1024px) 42vw, 92vw" ratio={4 / 5} />
        </div>
        <div className="prose-night">
          <h2 id="st-h" className="!mt-0">The founding story</h2>
          <p>
            Ilse Verhaegen spent nine years behind the counter of a hospital pharmacy in Ghent, measuring, labelling, logging. In the winter of 2018 she began pouring candles at night in her attic on the Kraanlei as a way to stop thinking about work. She treated them the way she had treated medicine: a formula written down once, weighed exactly, and never changed without a note in the log.
          </p>
          <p>
            The first formula, No. 01 Oxblood &amp; Oud, sold out at the Ghent Winter Festival in December 2019. By 2021 the attic had become the ground-floor shop, with the pouring room in the brick cellar below. Today there are ten formulas and four of us, and we still pour every jar by hand.
          </p>
          <h2>Why the shop opens at four</h2>
          <p>
            Candles are made to be smelled lit and seen in the dark. So the counter opens in the late afternoon, every formula burns on the shelf, and the lights stay low. Come at blue hour and you will see why the whole brand lives after dark.
          </p>
          <h2>What we promise</h2>
          <ul>
            <li>Formulas are fixed and numbered. If we ever change one, it gets a new number.</li>
            <li>Every jar carries a batch number and pour date, and we keep the log.</li>
            <li>Plant and beeswax only: no paraffin, no phthalates, every allergen listed on the label.</li>
            <li>Smoked glass made in Wallonia, refillable at the shop for 25% less.</li>
          </ul>
        </div>
      </section>

      <section className="wrap py-24" aria-labelledby="how-h">
        <p className="kicker">How it is made</p>
        <h2 id="how-h" className="serif-lg mt-3">Four steps, <em className="glow-text">after dark</em></h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.t} data-reveal style={{ ["--d" as string]: `${i * 0.08}s` }}>
              <div className="overflow-hidden border border-line">
                <Picture name={s.img} sizes="(min-width: 1280px) 22vw, (min-width: 768px) 45vw, 92vw" ratio={4 / 3} />
              </div>
              <p className="mono mt-4 text-sm text-brass">Step {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-3xl">{s.t}</h3>
              <p className="mt-2 text-parch/85">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap" aria-labelledby="team-h">
        <h2 id="team-h" className="serif-md">The night shift</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Ilse Verhaegen", "Founder & formulator", "Former hospital pharmacist. Writes every formula and still weighs the saffron herself."],
            ["Wannes De Cock", "Head pourer", "Trained as a chocolatier; tempers wax the way he once tempered couverture."],
            ["Noor El Amrani", "Counter & refills", "Runs the Kraanlei shop and knows every regular's formula by heart."],
            ["Dr. Anouk Peeters", "Consulting perfumer (sample)", "Reviews new formulas for safety and IFRA compliance twice a year."],
          ].map(([n, r, d]) => (
            <li key={n} className="label p-6">
              <p className="text-2xl">{n}</p>
              <p className="mono mt-1 text-xs uppercase tracking-[0.12em] text-amber">{r}</p>
              <p className="mt-3 text-parch/85">{d}</p>
            </li>
          ))}
        </ul>
        <p className="mono mt-4 text-xs text-smoke">Team members and credentials are sample content for this demo store.</p>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/shop/" className="btn btn-amber">See the ten formulas</Link>
          <Link href="/contact/" className="btn btn-ghost">Visit the counter</Link>
        </div>
      </section>
    </>
  );
}
