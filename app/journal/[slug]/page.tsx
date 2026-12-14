import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPost } from "@/lib/journal";
import { site } from "@/lib/site";
import Picture from "@/components/Picture";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, MoonMark } from "@/components/Bits";

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/journal/${p.slug}/` },
    openGraph: { type: "article", title: p.title, description: p.description, publishedTime: p.date, images: [{ url: `/images/${p.image}-1200.webp` }] },
  };
}

const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  return (
    <>
      <Breadcrumbs items={[{ name: "Night notes", href: "/journal/" }, { name: p.title, href: `/journal/${p.slug}/` }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.title,
          description: p.description,
          datePublished: p.date,
          dateModified: p.date,
          image: `${site.url}/images/${p.image}-1200.webp`,
          author: { "@type": "Person", name: p.author.split(",")[0] },
          publisher: { "@type": "Organization", name: site.legalName, logo: { "@type": "ImageObject", url: `${site.url}/favicon.svg` } },
          mainEntityOfPage: `${site.url}/journal/${p.slug}/`,
        }}
      />
      <article>
        <header className="wrap max-w-4xl pb-10 pt-10">
          <MoonMark className="h-9 w-9 text-parch" />
          <p className="kicker mt-5">{p.category} · {p.readMins} min read</p>
          <h1 className="serif-lg mt-4">{p.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-parch/85">{p.description}</p>
          <p className="mono mt-5 text-xs uppercase tracking-[0.12em] text-smoke">By {p.author} · <time dateTime={p.date}>{fmt(p.date)}</time></p>
        </header>
        <div className="wrap max-w-5xl">
          <div className="overflow-hidden border border-line"><Picture name={p.image} sizes="(min-width: 1024px) 64rem, 92vw" ratio={16 / 9} priority /></div>
        </div>
        <div className="prose-night wrap max-w-3xl pt-10">
          {p.body.map((b, i) =>
            b.type === "h2" ? <h2 key={i}>{b.text}</h2> :
            b.type === "list" ? <ul key={i}>{b.items.map((t) => <li key={t}>{t}</li>)}</ul> :
            b.type === "quote" ? <blockquote key={i} className="my-10 border-l-2 border-amber pl-6 text-3xl italic leading-snug text-amber-hi">{b.text}</blockquote> :
            <p key={i}>{b.text}</p>
          )}
          <p className="!mt-12 border-t border-line pt-6 text-sm">More practical advice in the <Link href="/candle-care/">candle care guide</Link>, or <Link href="/shop/">browse the ten formulas</Link>.</p>
        </div>
      </article>
      <section className="wrap mt-16 max-w-5xl" aria-labelledby="more">
        <h2 id="more" className="serif-md">Keep reading</h2>
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {posts.filter((x) => x.slug !== p.slug).map((o) => (
            <li key={o.slug}>
              <Link href={`/journal/${o.slug}/`} className="label block p-6 hover:border-amber">
                <span className="kicker">{o.category}</span>
                <span className="mt-2 block text-2xl leading-tight">{o.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
