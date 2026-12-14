import type { Metadata } from "next";
import Link from "next/link";
import RitualBuilder from "@/components/RitualBuilder";
import { Breadcrumbs, PageHead } from "@/components/Bits";

export const metadata: Metadata = {
  title: "Candle Gift Box Builder | The After-Dark Ritual Box",
  description: "Build a candle gift box in Ghent: choose the hour, three Vial candles, a brass snuffer or match jar, and a hand-lettered label. From €81, free Benelux delivery.",
  alternates: { canonical: "/gift-sets/" },
};

export default function GiftSets() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Ritual box", href: "/gift-sets/" }]} />
      <PageHead
        folio="04"
        kicker="Gift sets · the after-dark ritual box"
        title={<>A box for <em className="glow-text">one particular</em> hour of the night.</>}
        intro="Three Vial candles (80 g, about 18 hours each) in a black case, chosen for the hour they will be lit. Add tools, letter the lid, and we wrap it by hand the night it ships."
      />
      <div className="wrap">
        <RitualBuilder />
        <p className="mt-16 max-w-2xl text-parch/80">
          Want something larger for a client or a wedding table? We make corporate and event sets from twenty boxes. See <Link href="/wholesale/" className="text-amber-hi underline underline-offset-4">wholesale</Link>, or read <Link href="/shipping-returns/" className="text-amber-hi underline underline-offset-4">how gift orders ship</Link>.
        </p>
      </div>
    </>
  );
}
