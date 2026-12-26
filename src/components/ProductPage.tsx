import Image from "next/image";
import Link from "next/link";
import { img, products, type Product } from "@/lib/site";
import { PageHero } from "./PageHero";
import { Reveal } from "./Reveal";
import { SectionHead, Process, FaqSection } from "./Sections";
import { DocumentsTabs } from "./Interactive";
import { Calculators } from "./Calculators";
import { EnquirySection } from "./EnquirySection";

const check = "m5 12 4.5 4.5L19 7";

export function ProductPage({ product: p }: { product: Product }) {
  const others = products.filter((o) => o.slug !== p.slug);
  return (
    <>
      <PageHero photo={p.photo} eyebrow="Loan solutions" title={p.title} intro={p.intro}
        crumbs={[{ href: "/", label: "Home" }, { label: p.title }]}>
        <div className="flex flex-wrap gap-3">
          <a href="#enquire" className="group inline-flex items-center gap-2 rounded-md bg-gold-500 px-7 py-4 font-semibold text-navy-900 transition hover:bg-gold-400">
            Enquire now <span className="transition group-hover:translate-x-1">→</span>
          </a>
          <a href="#calculator" className="inline-flex items-center rounded-md border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-navy-900">
            {p.calculator === "bt" ? "Estimate your savings" : "Calculate your EMI"}
          </a>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHead eyebrow="How we help" title={`What you get with Credad Capital`} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {p.features.map((f, i) => (
            <Reveal key={f.t} delay={i * 80} className="h-full">
              <div className="group h-full rounded-lg border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-navy-800/30 hover:shadow-[0_20px_40px_-24px_rgba(16,41,66,.4)]">
                <span className="text-sm font-bold text-gold-700">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold text-navy-900">{f.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="relative aspect-[5/4] overflow-hidden rounded-lg">
              <Image src={img(p.photo, 1200)} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Who it’s for" title={`Is ${p.title.toLowerCase()} right for you?`} />
            <ul className="mt-8 space-y-4">
              {p.suitedFor.map((s, i) => (
                <Reveal key={s} delay={i * 70}>
                  <li className="flex items-start gap-4 rounded-lg border border-line p-5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy-900 text-gold-400">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={check} /></svg>
                    </span>
                    <span className="pt-1 font-medium text-ink">{s}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">Eligibility, sanction and disbursement are subject to the respective lender’s policies.</p>
          </div>
        </div>
      </section>

      <section id="calculator" className="scroll-mt-24 bg-[#eef2f7] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHead eyebrow="Plan with confidence" title="Run the numbers" />
          <Reveal delay={100} className="mt-10"><Calculators initial={p.calculator} /></Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHead eyebrow="Be prepared" title="Documents you’ll typically need" intro="Exact requirements vary by lender and profile." />
        <Reveal delay={100} className="mt-10"><DocumentsTabs /></Reveal>
      </section>

      <Process />
      <FaqSection items={p.faqs} title={`${p.title}: common questions`} />
      <EnquirySection defaultType={p.type} />

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHead eyebrow="Explore more" title="Other loan solutions" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {others.map((o) => (
            <Reveal key={o.slug}>
              <Link href={`/${o.slug}`} className="group relative flex h-56 items-end overflow-hidden rounded-lg p-8 text-white">
                <Image src={img(o.photo, 1000)} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-10 object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/90 via-navy-900/40 to-transparent" />
                <div>
                  <h3 className="text-2xl font-bold">{o.title}</h3>
                  <p className="mt-1 max-w-md text-white/80">{o.short}</p>
                  <span className="mt-3 inline-flex items-center gap-2 font-semibold text-gold-400">Learn more <span className="transition group-hover:translate-x-1">→</span></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
