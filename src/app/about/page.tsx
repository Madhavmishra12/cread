import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SectionHead, Partners, Process } from "@/components/Sections";
import { Reveal } from "@/components/Reveal";
import { ContactBand } from "@/components/Footer";
import { img, photos } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: "Credad Capital is a loan facilitation business helping you explore home loans, loans against property and balance transfers.",
  alternates: { canonical: "/about" },
};

const values = [
  { t: "Clarity", b: "We explain options, costs and next steps in plain language so you can decide with confidence." },
  { t: "Transparency", b: "We are a loan facilitation business, not a lender, and we are upfront about how the process works." },
  { t: "Personal attention", b: "You speak with an advisor who understands your requirements, not a call queue." },
];

export default function Page() {
  return (
    <>
      <PageHero photo={photos.cityHousing} eyebrow="About Credad Capital" title="Your aspirations. Our expertise."
        intro="We help individuals and families navigate home financing with clarity, from the first conversation to lender processing."
        crumbs={[{ href: "/", label: "Home" }, { label: "About us" }]} />

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHead eyebrow="Who we are" title="A loan facilitation partner for your home finance journey" />
          <Reveal delay={100}>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                Credad Capital helps you explore home loans, loans against property and home loan balance transfers. We
                work with established housing finance companies and guide you through eligibility, documentation and the
                application journey.
              </p>
              <p>
                We are a loan facilitation business, not a lender. Loan eligibility, sanction and disbursement are
                decided by the respective lender, and no loan approval or rate is guaranteed.
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={150}>
          <div className="relative aspect-[5/4] overflow-hidden rounded-lg">
            <Image src={img(photos.laptopMeeting, 1200)} alt="Two people discussing documents at a table with a laptop" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHead eyebrow="What we stand for" title="How we work with you" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 100} className="h-full">
                <div className="h-full rounded-lg border-t-4 border-gold-600 bg-paper p-8 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(16,41,66,.4)]">
                  <h3 className="text-xl font-bold text-navy-900">{v.t}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{v.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <Partners />
      <ContactBand />
    </>
  );
}
