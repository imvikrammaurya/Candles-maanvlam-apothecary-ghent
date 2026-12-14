import type { Metadata } from "next";
import ScentQuiz from "@/components/ScentQuiz";
import { Breadcrumbs, PageHead } from "@/components/Bits";

export const metadata: Metadata = {
  title: "Scent Finder Quiz | Find Your Candle in Three Questions",
  description: "Not sure which candle to choose? Answer three questions about mood, room and season and the Maanvlam apothecary writes you a scent prescription.",
  alternates: { canonical: "/scent-finder/" },
};

export default function ScentFinder() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Consultation", href: "/scent-finder/" }]} />
      <PageHead folio="05" kicker="Scent finder · a consultation in three questions" title={<>Tell us about the <em className="glow-text">evening.</em></>} intro="The same three questions we ask at the counter on Kraanlei. Under a minute, and we write the prescription." />
      <div className="wrap">
        <ScentQuiz />
      </div>
    </>
  );
}
