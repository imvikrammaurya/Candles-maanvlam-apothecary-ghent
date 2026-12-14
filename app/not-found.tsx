import Link from "next/link";
import { CandleFlame } from "@/components/Bits";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <span className="text-5xl opacity-40"><CandleFlame /></span>
      <p className="kicker mt-8">Error 404 · formula not found</p>
      <h1 className="serif-lg mt-4 max-w-3xl">This page went out <em className="glow-text">in the draft.</em></h1>
      <p className="mt-5 max-w-lg text-lg text-parch/85">The link may be old, or the page moved to another shelf. Relight from one of these.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-amber">Back to the apothecary</Link>
        <Link href="/shop/" className="btn btn-ghost">All ten formulas</Link>
      </div>
    </section>
  );
}
