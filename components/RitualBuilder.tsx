"use client";
import { useState } from "react";
import { products } from "@/lib/products";
import { eur } from "@/lib/site";
import { useCart } from "./CartContext";

const VIAL = 24;
const BOX = 9;
const HOURS = [
  { id: "blue", label: "Blue hour", time: "17:00", note: "Lamps on, coats off. Bright, bitter, awake." },
  { id: "supper", label: "After supper", time: "20:30", note: "Plates cleared, wine left. Fruit and flowers." },
  { id: "late", label: "The late hour", time: "23:00", note: "One lamp, a book. Leather, smoke, resin." },
  { id: "witching", label: "Witching hour", time: "03:00", note: "Insomnia's own kit. Stone, incense, beeswax." },
] as const;
const SUGGEST: Record<string, string[]> = {
  blue: ["bitter-orange-tincture", "absinthe-vetiver", "black-fig-cassis"],
  supper: ["black-fig-cassis", "night-blooming-jasmine", "tobacco-flower"],
  late: ["smoked-tea-leather", "oxblood-oud", "amber-resin-labdanum"],
  witching: ["incense-wet-stone", "beeswax-myrrh", "night-blooming-jasmine"],
};
const TOOLS = [
  { id: "snuffer", label: "Brass bell snuffer", price: 18, note: "Puts the flame out without smoke or spatter" },
  { id: "trimmer", label: "Wick trimmer", price: 16, note: "Angled blades reach into deep jars" },
  { id: "matches", label: "Apothecary match jar", price: 9, note: "60 long matches with a striker on the lid" },
] as const;

/** The after-dark ritual builder: an hour, three Vial formulas, tools, and a hand-lettered label. */
export default function RitualBuilder() {
  const { add } = useCart();
  const [hour, setHour] = useState<(typeof HOURS)[number]["id"]>("late");
  const [picks, setPicks] = useState<string[]>(SUGGEST.late);
  const [tools, setTools] = useState<string[]>(["snuffer"]);
  const [label, setLabel] = useState("");
  const [added, setAdded] = useState(false);
  const full = picks.length === 3;
  const toolsTotal = TOOLS.filter((t) => tools.includes(t.id)).reduce((a, t) => a + t.price, 0);
  const total = 3 * VIAL + BOX + toolsTotal;
  const h = HOURS.find((x) => x.id === hour)!;
  const chosen = picks.map((s) => products.find((p) => p.slug === s)!);

  const toggle = (slug: string) => {
    setAdded(false);
    setPicks((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : prev.length >= 3 ? prev : [...prev, slug]));
  };

  return (
    <div className="grid gap-12 lg:grid-cols-[1.45fr_1fr]">
      <div className="space-y-14">
        <fieldset className="min-w-0">
          <legend className="text-3xl"><span className="mono mr-3 text-sm text-brass">I.</span>Choose the hour</legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {HOURS.map((o) => (
              <label key={o.id} className={`cursor-pointer border p-5 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-amber ${hour === o.id ? "border-amber bg-amber/10" : "border-line hover:border-brass"}`}>
                <input
                  type="radio"
                  name="hour"
                  className="sr-only"
                  checked={hour === o.id}
                  onChange={() => {
                    setHour(o.id);
                    setPicks(SUGGEST[o.id]);
                    setAdded(false);
                  }}
                />
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-xl">{o.label}</span>
                  <span className="mono text-sm text-amber">{o.time}</span>
                </span>
                <span className="mt-1 block text-sm text-smoke">{o.note}</span>
              </label>
            ))}
          </div>
          <p className="mono mt-3 text-xs uppercase tracking-[0.12em] text-smoke">Choosing an hour fills the box with our three suggestions. Change them below.</p>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="text-3xl"><span className="mono mr-3 text-sm text-brass">II.</span>Three Vial formulas</legend>
          <p className="mono mt-1 text-xs uppercase tracking-[0.12em] text-smoke" aria-live="polite">{picks.length} of 3 chosen{full ? " · tap a chosen formula to swap it" : ""}</p>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
            {products.map((p) => {
              const on = picks.includes(p.slug);
              const off = !on && full;
              return (
                <li key={p.slug}>
                  <button
                    type="button"
                    aria-pressed={on}
                    disabled={off}
                    onClick={() => toggle(p.slug)}
                    className={`flex h-full w-full flex-col items-center border p-3 text-center transition-all ${on ? "border-amber bg-amber/10 shadow-[0_0_30px_-8px_var(--amber)]" : "border-line hover:border-brass"} ${off ? "cursor-not-allowed opacity-40" : ""}`}
                  >
                    <span className="vial !h-16 !w-7" aria-hidden="true" style={{ ["--c" as string]: p.notes.base[1][1] }}>
                      <span className="vial-liquid" style={{ opacity: on ? 1 : 0.5 }} />
                    </span>
                    <span className="mono mt-2 text-[0.64rem] text-brass">No. {p.no}</span>
                    <span className="text-base leading-tight">{p.name}</span>
                    {on && <span className="mono mt-1 text-[0.64rem] uppercase tracking-[0.12em] text-amber">In the box</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="text-3xl"><span className="mono mr-3 text-sm text-brass">III.</span>The tools</legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {TOOLS.map((t) => (
              <label key={t.id} className={`flex cursor-pointer flex-col border p-4 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-amber ${tools.includes(t.id) ? "border-amber bg-amber/10" : "border-line hover:border-brass"}`}>
                <input type="checkbox" className="sr-only" checked={tools.includes(t.id)} onChange={() => setTools((prev) => (prev.includes(t.id) ? prev.filter((x) => x !== t.id) : [...prev, t.id]))} />
                <span className="flex items-baseline justify-between gap-2"><span className="text-lg leading-tight">{t.label}</span><span className="mono text-sm text-amber-hi">+{eur(t.price)}</span></span>
                <span className="mt-1 text-sm text-smoke">{t.note}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="ritual-label" className="text-3xl"><span className="mono mr-3 text-sm text-brass">IV.</span>Letter the label</label>
          <p className="mt-1 text-smoke">We hand-letter it in walnut ink on the lid. A name, a date, a line of a poem.</p>
          <input id="ritual-label" type="text" maxLength={32} value={label} onChange={(e) => { setLabel(e.target.value); setAdded(false); }} placeholder="For Mira, on the longest night" className="mt-4 min-h-12 w-full border-b border-line bg-transparent text-xl italic text-parch placeholder:text-smoke/70 focus:border-amber focus:outline-none" />
          <p className="mono mt-1 text-right text-xs text-smoke">{label.length}/32</p>
        </div>
      </div>

      <aside aria-labelledby="ritual-sum" className="lg:sticky lg:top-28 lg:self-start">
        <div className="border border-line bg-night-2 p-6 shadow-[0_40px_100px_-40px_rgba(233,165,76,.35)] md:p-8">
          <h2 id="ritual-sum" className="kicker">Your ritual box</h2>
          {/* the box preview: three glowing vials in a black case, the label on the lid */}
          <div className="relative mt-5 overflow-hidden border border-line-soft bg-[#120d10] px-4 pb-6 pt-10" aria-hidden="true">
            <div className="absolute inset-0" style={{ background: "radial-gradient(70% 60% at 50% 100%, rgba(233,165,76,.18), transparent)" }} />
            <div className="relative flex items-end justify-center gap-5">
              {[0, 1, 2].map((k) => {
                const p = chosen[k];
                return (
                  <div key={k} className="flex flex-col items-center gap-2">
                    {p && <span className="flame text-lg" />}
                    <span className="vial !h-24 !w-10" style={{ ["--c" as string]: p ? p.notes.heart[0][1] : "#3a2a2e" }}>
                      <span className="vial-liquid" style={{ opacity: p ? 1 : 0.2 }} />
                    </span>
                    <span className="mono text-[0.62rem] text-brass">{p ? `No. ${p.no}` : "—"}</span>
                  </div>
                );
              })}
            </div>
            <div className="label relative mx-auto mt-6 max-w-[16rem] bg-[#e9dfcb] px-4 py-3 text-center text-night">
              <p className="mono text-[0.58rem] uppercase tracking-[0.2em] text-[#6b1f2a]">Maanvlam · {h.label} · {h.time}</p>
              <p className="mt-1 min-h-[1.75rem] text-lg italic leading-snug">{label || "Your words, by hand"}</p>
            </div>
          </div>
          <dl className="mono mt-6 space-y-1.5 text-sm">
            <div className="flex justify-between"><dt>3 × Vial 80 g</dt><dd>{eur(3 * VIAL)}</dd></div>
            <div className="flex justify-between"><dt>Black case &amp; lettering</dt><dd>{eur(BOX)}</dd></div>
            {TOOLS.filter((t) => tools.includes(t.id)).map((t) => (
              <div key={t.id} className="flex justify-between text-smoke"><dt>{t.label}</dt><dd>{eur(t.price)}</dd></div>
            ))}
            <div className="flex items-baseline justify-between border-t border-line pt-3 text-parch"><dt>Total incl. VAT</dt><dd className="font-serif text-3xl">{eur(total)}</dd></div>
          </dl>
          <button
            type="button"
            disabled={!full}
            onClick={() => {
              add({
                key: `ritual:${hour}:${picks.join("+")}:${tools.join("+")}:${label}`,
                slug: "ritual-box",
                name: `Ritual box, ${h.label}: ${chosen.map((p) => `No. ${p.no}`).join(", ")}`,
                variant: [tools.length ? TOOLS.filter((t) => tools.includes(t.id)).map((t) => t.label).join(", ") : "No tools", label ? `Label: “${label}”` : "Plain label"].join(" · "),
                price: total,
                image: chosen[0].images[0],
                href: "/gift-sets/",
              });
              setAdded(true);
            }}
            className="btn btn-amber mt-6 w-full disabled:cursor-not-allowed disabled:opacity-50"
          >
            {full ? "Add ritual box to bag" : `Choose ${3 - picks.length} more`}
          </button>
          <p className="mono mt-3 text-center text-[0.68rem] uppercase tracking-[0.12em] text-smoke" aria-live="polite">{added ? "Added. Lettered by hand the night it ships." : "Ritual boxes ship free to BE, NL and LU."}</p>
        </div>
      </aside>
    </div>
  );
}
