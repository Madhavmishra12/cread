import { Hero, TrustBar } from "@/components/Hero";
import { Solutions, WhyUs, Partners, Process, FaqSection, SectionHead } from "@/components/Sections";
import { Calculators } from "@/components/Calculators";
import { Reveal } from "@/components/Reveal";
import { ContactBand } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Solutions />
      <WhyUs />
      <section id="calculator" className="scroll-mt-24 bg-[#eef2f7] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHead
            eyebrow="Plan with confidence"
            title="Loan calculators"
            intro="Estimate your EMI, check how much you may be eligible for, or see what a balance transfer could save you."
          />
          <Reveal delay={100} className="mt-12"><Calculators /></Reveal>
        </div>
      </section>
      <Partners />
      <Process />
      <FaqSection />
      <ContactBand />
    </>
  );
}
