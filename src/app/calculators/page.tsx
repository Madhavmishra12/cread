import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Calculators } from "@/components/Calculators";
import { EnquirySection } from "@/components/EnquirySection";
import { Reveal } from "@/components/Reveal";
import { photos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Loan calculators",
  description: "Home loan EMI calculator, loan eligibility calculator and balance transfer savings calculator.",
  alternates: { canonical: "/calculators" },
};

export default function Page() {
  return (
    <>
      <PageHero photo={photos.highRise} eyebrow="Plan with confidence" title="Loan calculators"
        intro="Estimate your monthly EMI, check how much you may be eligible to borrow, or see what a balance transfer could save you."
        crumbs={[{ href: "/", label: "Home" }, { label: "Calculators" }]} />
      <section id="calculator" className="bg-[#eef2f7] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal><Calculators /></Reveal>
        </div>
      </section>
      <EnquirySection title="Want an advisor to check these numbers?" />
    </>
  );
}
