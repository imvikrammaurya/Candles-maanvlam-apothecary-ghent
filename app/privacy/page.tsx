import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Breadcrumbs, PageHead } from "@/components/Bits";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Maanvlam handles personal data: what this demo store stores in your browser, what we receive when you email an order, and your rights under the GDPR.",
  alternates: { canonical: "/privacy/" },
};

export default function Privacy() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Privacy", href: "/privacy/" }]} />
      <PageHead folio="13" kicker="Legal" title="Privacy policy" intro="Last updated 10 December 2026. Template text for a demo store: have it reviewed by a lawyer before launch." />
      <div className="prose-night wrap max-w-3xl">
        <h2>Who we are</h2>
        <p>{site.legalName}, {site.street}, {site.postalCode} {site.cityLocal}, Belgium, is the controller of personal data processed through this website. Contact: {site.email}.</p>
        <h2>What this site stores</h2>
        <ul>
          <li>Your bag and your lamp setting are saved in your own browser (localStorage) so they survive a reload. They never leave your device.</li>
          <li>This site sets no tracking cookies and loads no advertising or analytics scripts.</li>
        </ul>
        <h2>When you contact us or order</h2>
        <p>Forms on this site open your own email app; nothing is submitted to a server. When you send us an email or an order, we use your name, address and email only to answer and fulfil it, and we keep order records for seven years as Belgian accounting law requires.</p>
        <h2>Payments</h2>
        <p>This demo store collects no payment details. At launch, payments will be handled by a certified payment provider, which processes your card or Bancontact details under its own privacy policy.</p>
        <h2>Your rights</h2>
        <p>Under the GDPR you may ask to access, correct, delete or export your data, or object to its use. Write to {site.email}. You may also complain to the Belgian Data Protection Authority (Gegevensbeschermingsautoriteit).</p>
      </div>
    </>
  );
}
