import Link from "next/link";
import { products, collections, bySlug } from "@/lib/products";
import { posts } from "@/lib/journal";
import { site, eur } from "@/lib/site";
import Picture from "@/components/Picture";
import ProductCard from "@/components/ProductCard";
import HeroSpecimen from "@/components/HeroSpecimen";
import MatchStrike from "@/components/MatchStrike";
import Vials, { type VialItem } from "@/components/Vials";
import { CandleFlame, Marquee, Stars, SampleNote } from "@/components/Bits";

const bench: (VialItem & { from: string })[] = [
  { name: "Saffron", color: "#e0882c", from: "oxblood-oud", detail: "Hay-like, leathery and faintly metallic. A pinch warms dark fruit; too much tastes of coins, so we weigh it to the tenth of a gram." },
  { name: "Jasmine sambac", color: "#f3e3b5", from: "night-blooming-jasmine", detail: "The night-opening jasmine of Arabian gardens: creamy, green and slightly animal. It needs darkness to make sense." },
  { name: "Lapsang souchong", color: "#7a4a22", from: "smoked-tea-leather", detail: "Black tea smoked over pine fires. Gives a dry, resinous smoke that feels like a library, not a bonfire." },
  { name: "Beeswax", color: "#d89a3a", from: "beeswax-myrrh", detail: "From hives in the Bourgoyen reserve on Ghent's western edge. Honeyed, slightly floral, and it makes every flame glow more golden." },
  { name: "Black fig", color: "#5a2a4a", from: "black-fig-cassis", detail: "Milky, green and jammy at once: the leaf, the sap and the split fruit together." },
  { name: "Bitter orange", color: "#e5782a", from: "bitter-orange-tincture", detail: "Cold-pressed Seville peel. Sharper and more bitter than sweet orange, which is exactly why it cuts through a heavy evening." },
  { name: "Frankincense", color: "#d0c090", from: "incense-wet-stone", detail: "Olibanum resin: lemony, peppery and cool. The smell of church doors left open after rain." },
  { name: "Wormwood", color: "#8ab04a", from: "absinthe-vetiver", detail: "The bitter herb of absinthe, rebuilt as a safe accord. Green, sharp and strangely refreshing." },
  { name: "Tobacco leaf", color: "#a0602a", from: "tobacco-flower", detail: "Cured leaf, not smoke: honeyed, hay-like and warm, like a drying barn in September." },
  { name: "Labdanum", color: "#a8661e", from: "amber-resin-labdanum", detail: "A sticky resin from Mediterranean rockrose: leathery, sweet and deep. The heart of every true amber." },
];

const reviews = products.flatMap((p) => p.reviews.slice(0, 1).map((r) => ({ ...r, p }))).slice(0, 3);

export default function Home() {
  const best = ["oxblood-oud", "night-blooming-jasmine", "smoked-tea-leather", "amber-resin-labdanum"].map(bySlug);
  return (
    <>
      {/* ---------- Hero: the ledger and the lit jar ---------- */}
      <section className="wrap pb-24 pt-8 md:pt-14" aria-labelledby="hero-h">
        <div className="max-w-5xl">
          <p className="kicker">Kaarsenapotheek · {site.district}, {site.city} · est. {site.founded}</p>
          <h1 id="hero-h" className="display mt-5">
            Light is the <em className="glow-text">last</em> ingredient.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-parch/85 md:text-xl">
            Ten numbered candle formulas of rapeseed and Ghent beeswax, hand-poured into smoked glass after dark. Every batch is logged by hand, every jar is dated.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop/" className="btn btn-amber">Open the formulary</Link>
            <Link href="/scent-finder/" className="btn btn-ghost">Book a scent consultation</Link>
          </div>
        </div>
        <div className="mt-14">
          <HeroSpecimen rows={products.map((p) => ({ slug: p.slug, no: p.no, name: p.name, latin: p.latin, image: p.images[0], batch: p.batch, hour: p.hour }))}>
            <Picture name="hero-jar" priority sizes="(min-width: 1024px) 30rem, 92vw" ratio={4 / 5} alt="A Maanvlam candle glowing amber inside its glass in a dark room" />
          </HeroSpecimen>
        </div>
      </section>

      <div className="border-y border-line py-5 text-amber-hi">
        <Marquee items={["Saffron", "Jasmine sambac", "Lapsang souchong", "Beeswax", "Black fig", "Bitter orange", "Frankincense", "Wormwood", "Tobacco leaf", "Labdanum", "Oud", "Wet stone"]} />
      </div>

      {/* ---------- Bestsellers ---------- */}
      <section className="wrap py-24" aria-labelledby="best-h">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker">On the counter tonight</p>
            <h2 id="best-h" className="serif-lg mt-3">The four we <em className="glow-text">reorder</em> most</h2>
          </div>
          <Link href="/shop/" className="mono text-xs uppercase tracking-[0.14em] text-amber underline-offset-4 hover:underline">All ten formulas →</Link>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {best.map((p, i) => (
            <li key={p.slug} data-reveal style={{ ["--d" as string]: `${i * 0.08}s` }} className={i % 2 ? "lg:mt-16" : ""}>
              <ProductCard p={p} />
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Signature: the match strike ---------- */}
      <MatchStrike />

      {/* ---------- Ingredient vials ---------- */}
      <section className="wrap py-24" aria-labelledby="bench-h">
        <div className="mx-auto max-w-3xl text-center">
          <p className="kicker">The tincture bench</p>
          <h2 id="bench-h" className="serif-lg mt-3">Ten ingredients that <em className="glow-text">glow</em></h2>
          <p className="mt-5 text-lg text-parch/85">One signature material from each formula, kept in a stoppered vial above the pouring bench. Choose a vial to read its card.</p>
        </div>
        <div className="mt-6">
          <Vials
            label="Signature ingredients"
            items={bench.map((b) => {
              const p = bySlug(b.from);
              return { ...b, fill: 40 + ((b.name.length * 7) % 45), links: [{ href: `/shop/${p.slug}/`, label: `No. ${p.no} ${p.name}` }] };
            })}
          />
        </div>
      </section>

      {/* ---------- Collections as cabinet drawers ---------- */}
      <section className="wrap py-16" aria-labelledby="col-h">
        <p className="kicker">The cabinet</p>
        <h2 id="col-h" className="serif-lg mt-3">Three drawers</h2>
        <ul className="mt-10 border-t border-line">
          {collections.map((c, i) => (
            <li key={c.id} className="group border-b border-line">
              <Link href={`/collections/${c.id}/`} className="grid items-center gap-4 py-6 md:grid-cols-[5rem_1fr_14rem] lg:grid-cols-[5rem_1fr_16rem_15rem] md:gap-8 md:py-8">
                <span className="mono text-sm text-brass">Drawer {String.fromCharCode(65 + i)}</span>
                <span>
                  <span className="block text-4xl transition-colors group-hover:text-amber-hi md:text-6xl">{c.name}</span>
                  <span className="mt-2 block max-w-xl text-parch/80">{c.intro}</span>
                </span>
                <span className="relative hidden h-28 overflow-hidden border border-line-soft md:block">
                  <Picture name={c.image} sizes="16rem" ratio={16 / 7} className="block h-full" imgClassName="h-full w-full object-cover opacity-60 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0" />
                </span>
                <span className="mono flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-smoke md:col-start-2 lg:col-start-auto lg:justify-end">
                  {c.season}
                  {/* the brass drawer pull */}
                  <span aria-hidden="true" className="h-3 w-10 rounded-full border border-brass transition-all group-hover:w-14 group-hover:bg-brass/30" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Ritual box teaser ---------- */}
      <section className="py-24" aria-labelledby="rit-h">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
            {/* a night clock: 17:00 to 03:00 marked in amber */}
            <svg viewBox="0 0 200 200" className="h-full w-full">
              <circle cx="100" cy="100" r="96" fill="none" stroke="var(--line)" />
              <circle cx="100" cy="100" r="80" fill="none" stroke="var(--line-soft)" strokeDasharray="1 5.6" />
              <path d="M100 100 L100 20 A80 80 0 0 1 169.3 140 Z" fill="rgba(233,165,76,.12)" />
              <path d="M100 20 A80 80 0 0 1 169.3 140" fill="none" stroke="var(--amber)" strokeWidth="2" />
              {Array.from({ length: 12 }).map((_, i) => (
                <line key={i} x1="100" y1="8" x2="100" y2={i % 3 === 0 ? 20 : 14} stroke="var(--brass)" strokeWidth="1.2" transform={`rotate(${i * 30} 100 100)`} />
              ))}
              <line x1="100" y1="100" x2="100" y2="42" stroke="var(--parch)" strokeWidth="2" transform="rotate(330 100 100)" />
              <line x1="100" y1="100" x2="100" y2="28" stroke="var(--parch)" strokeWidth="1" />
              <circle cx="100" cy="100" r="3" fill="var(--amber)" />
            </svg>
            <span className="absolute left-1/2 top-[56%] -translate-x-1/2 text-4xl"><CandleFlame /></span>
          </div>
          <div>
            <p className="kicker">The after-dark ritual box</p>
            <h2 id="rit-h" className="serif-lg mt-3">Choose the hour. <em className="glow-text">We choose the rest.</em></h2>
            <p className="mt-5 max-w-lg text-lg text-parch/85">
              Pick when you light up: blue hour, after supper, the late hour or the witching hour. We suggest three Vial formulas for it, you swap any you like, add a brass snuffer or a match jar, and we hand-letter your words on the lid.
            </p>
            <p className="mono mt-4 text-sm text-amber-hi">From {eur(81)} · ships free in the Benelux</p>
            <Link href="/gift-sets/" className="btn btn-amber mt-8">Build a ritual box</Link>
          </div>
        </div>
      </section>

      {/* ---------- The lab log ---------- */}
      <section className="wrap py-16" aria-labelledby="lab-h">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="relative">
            <div data-mask className="overflow-hidden border border-line">
              <Picture name="jar-shelf" sizes="(min-width: 1024px) 40vw, 92vw" ratio={4 / 5} />
            </div>
            <p className="mono mt-3 text-xs text-smoke">The resin shelf, above the pouring bench on Kraanlei.</p>
          </div>
          <div>
            <p className="kicker">From the lab log</p>
            <h2 id="lab-h" className="serif-lg mt-3">We write everything down.</h2>
            <p className="mt-5 text-lg text-parch/85">
              Ilse Verhaegen trained as a pharmacist before she poured her first candle in the attic of a Patershol house in 2019. She kept the habits: weigh to the tenth of a gram, rest every blend, and log every batch. Her notebooks are still on the bench.
            </p>
            <ol className="mono mt-8 space-y-4 border-l border-line pl-6 text-sm leading-relaxed text-parch/85">
              <li><span className="text-amber">12.01.2019</span> · No. 01 written. Saffron at 0.6% too metallic. Retry at 0.4%.</li>
              <li><span className="text-amber">03.03.2021</span> · No. 03: added bergamot to lift the opening. Formula fixed from batch B-21/017.</li>
              <li><span className="text-amber">24.11.2026</span> · No. 04 poured with 25% Bourgoyen beeswax. Glow noticeably warmer. Keep.</li>
            </ol>
            <Link href="/our-story/" className="btn btn-ghost mt-10">Inside the apothecary</Link>
          </div>
        </div>
      </section>

      {/* ---------- Reviews as prescription slips ---------- */}
      <section className="wrap py-24" aria-labelledby="rev-h">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker">Patient notes</p>
            <h2 id="rev-h" className="serif-lg mt-3">{site.rating.value} out of 5, from {site.rating.count} reviews</h2>
          </div>
          <SampleNote />
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <li key={r.name} data-reveal style={{ ["--d" as string]: `${i * 0.1}s`, rotate: `${[-0.8, 0.6, -0.4][i]}deg` }} className="label bg-[#e9dfcb] p-6 text-night">
              <p className="mono flex justify-between text-[0.64rem] uppercase tracking-[0.16em] text-[#6b1f2a]"><span>Rx No. {r.p.no}</span><span>{r.city}</span></p>
              <Stars value={r.rating} className="mt-3 !text-[#8c2a38]" />
              <blockquote className="mt-3 text-lg italic leading-snug">“{r.text}”</blockquote>
              <p className="mono mt-4 text-xs text-[#4a3a34]">{r.name} · on {r.p.name}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Journal + visit ---------- */}
      <section className="wrap grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr]" aria-labelledby="jr-h">
        <div>
          <p className="kicker">Night notes</p>
          <h2 id="jr-h" className="serif-md mt-3">From the journal</h2>
          <ul className="mt-8 divide-y divide-line-soft border-y border-line-soft">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/journal/${p.slug}/`} className="group grid gap-1 py-5 sm:grid-cols-[9rem_1fr]">
                  <span className="mono text-xs uppercase tracking-[0.12em] text-brass">{p.category}</span>
                  <span className="text-2xl leading-tight group-hover:text-amber-hi">{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="label self-start p-7">
          <p className="kicker">Visit the counter</p>
          <p className="mt-3 text-3xl leading-tight">{site.street}, {site.district}</p>
          <p className="mt-3 text-parch/85">Every formula burning on the shelf, so you can smell them lit. Open from four in the afternoon, five days a week.</p>
          <dl className="mono mt-5 space-y-1 text-sm">
            {site.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4"><dt className="text-smoke">{h.days}</dt><dd>{h.time}</dd></div>
            ))}
          </dl>
          <Link href="/contact/" className="btn btn-ghost mt-6 w-full">Directions &amp; contact</Link>
        </div>
      </section>
    </>
  );
}
