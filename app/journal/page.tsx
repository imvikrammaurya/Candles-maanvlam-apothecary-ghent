import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/journal";
import Picture from "@/components/Picture";
import { Breadcrumbs, PageHead } from "@/components/Bits";

export const metadata: Metadata = {
  title: "Night Notes: Candle Journal from Ghent",
  description: "The Maanvlam journal: candle care that works, how to read a scent formula, and evening walks through Patershol, Ghent's oldest quarter.",
  alternates: { canonical: "/journal/" },
};

const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function Journal() {
  const [lead, ...rest] = posts;
  return (
    <>
      <Breadcrumbs items={[{ name: "Night notes", href: "/journal/" }]} />
      <PageHead folio="08" kicker="Night notes · the journal" title={<>Written after <em className="glow-text">closing time.</em></>} intro="Practical candle advice, the science of scent, and the city that inspired the formulas." />
      <div className="wrap">
        <article className="group grid gap-8 border-y border-line py-10 lg:grid-cols-2 lg:gap-14">
          <div className="overflow-hidden border border-line">
            <Picture name={lead.image} priority sizes="(min-width: 1024px) 45vw, 92vw" ratio={3 / 2} imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
          </div>
          <div className="flex flex-col justify-center">
            <p className="kicker">{lead.category} · {lead.readMins} min read</p>
            <h2 className="serif-md mt-3"><Link href={`/journal/${lead.slug}/`} className="hover:text-amber-hi">{lead.title}</Link></h2>
            <p className="mt-4 text-lg text-parch/85">{lead.description}</p>
            <p className="mono mt-4 text-xs text-smoke">{lead.author} · <time dateTime={lead.date}>{fmt(lead.date)}</time></p>
          </div>
        </article>
        <ul className="mt-12 grid gap-10 md:grid-cols-2">
          {rest.map((p) => (
            <li key={p.slug} className="group">
              <div className="overflow-hidden border border-line">
                <Picture name={p.image} sizes="(min-width: 768px) 45vw, 92vw" ratio={3 / 2} imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
              </div>
              <p className="kicker mt-5">{p.category} · {p.readMins} min read</p>
              <h2 className="mt-2 text-3xl leading-tight"><Link href={`/journal/${p.slug}/`} className="hover:text-amber-hi">{p.title}</Link></h2>
              <p className="mt-3 text-parch/85">{p.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
