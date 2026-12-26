import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal } from "./Reveal";
import { ParallaxImage } from "./Motion";
import { DocumentsTabs, Faq } from "./Interactive";
import Link from "next/link";
import { img, photos, products } from "@/lib/site";

export function SectionHead({ eyebrow, title, intro, light, center }: { eyebrow: string; title: ReactNode; intro?: string; light?: boolean; center?: boolean }) {
  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <div className={`eyebrow ${light ? "!text-gold-400" : ""}`}>{eyebrow}</div>
      <h2 className={`mt-3 text-balance text-[34px] font-bold leading-[1.15] tracking-tight sm:text-[42px] ${light ? "text-white" : "text-navy-900"}`}>{title}</h2>
      {intro && <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/75" : "text-muted"}`}>{intro}</p>}
    </Reveal>
  );
}

const Icon = ({ d, className = "h-6 w-6" }: { d: string; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

export function Solutions() {
  return (
    <section id="solutions" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead
          eyebrow="Our expertise"
          title="Financial solutions built around you"
          intro="Whether you are buying, refinancing or unlocking value, we help you compare options and move forward with clarity."
        />
      </div>
      <div className="mt-12 grid gap-7 md:grid-cols-3">
        {products.map((s, i) => (
          <Reveal key={s.title} delay={i * 100} className="h-full">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-24px_rgba(16,41,66,.35)]">
              <div className="relative h-52 overflow-hidden">
                <Image src={img(s.photo, 900)} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-xl font-bold text-navy-900">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.short}</p>
                <ul className="mt-5 space-y-2 text-[15px]">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5">
                      <Icon d="m5 12 4.5 4.5L19 7" className="h-4 w-4 text-gold-700" />{p}
                    </li>
                  ))}
                </ul>
                <Link href={`/${s.slug}`} className="mt-auto inline-flex items-center gap-2 pt-7 text-[15px] font-semibold text-navy-800 after:absolute after:inset-0">
                  Learn more <span className="transition group-hover:translate-x-1.5">→</span>
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const reasons = [
  { t: "Clear guidance", b: "Understand your options, costs and next steps before you apply.", d: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z" },
  { t: "Multiple lender options", b: "Explore offerings from our housing finance partners in one conversation.", d: "M4 20V10M10 20V4M16 20v-7M22 20H2" },
  { t: "Documentation support", b: "Know exactly what to prepare and get help organising your file.", d: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M9 14l2 2 4-4" },
  { t: "With you throughout", b: "Assistance from first enquiry through lender processing.", d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" },
];

export function WhyUs() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-8">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image src={img(photos.meeting, 1200)} alt="Advisor discussing loan options with clients" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 right-6 max-w-[260px] rounded-lg bg-navy-900 p-6 text-white shadow-xl sm:right-10">
            <div className="text-3xl font-bold text-gold-400">1:1</div>
            <div className="mt-1 text-sm text-white/80">Personal guidance from enquiry to disbursement</div>
          </div>
        </Reveal>
        <div>
          <SectionHead
            eyebrow="Why Credad Capital"
            title="A dependable partner for your home finance journey"
            intro="Borrowing for a home is a big decision. We keep the process simple, transparent and personal."
          />
          <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal key={r.t} delay={i * 80}>
                <div className="group">
                  <span className="grid h-12 w-12 place-items-center rounded-md bg-paper text-navy-800 transition duration-300 group-hover:bg-navy-900 group-hover:text-gold-400">
                    <Icon d={r.d} />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy-900">{r.t}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{r.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Documents() {
  return (
    <section id="documents" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <SectionHead
        eyebrow="Be prepared"
        title="Documents you’ll typically need"
        intro="Having these ready helps your application move faster. Exact requirements vary by lender and profile."
      />
      <Reveal delay={100} className="mt-10"><DocumentsTabs /></Reveal>
    </section>
  );
}

const partners = [
  { name: "Grihum Housing Finance Limited", bg: "#e8f2ed", stroke: "#287557", d: "M15 38 40 17 65 38 M23 34v28h34V34 M34 62V45h12v17" },
  { name: "Capri Global Housing Finance Limited", bg: "#eaf0f8", stroke: "#234b77", d: "M14 63h52 M22 63V35l18-17 18 17v28 M33 63V46h14v17 M17 35 40 13 63 35" },
];

export function Partners() {
  return (
    <section id="partners" className="border-y border-line bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:px-8">
        <div>
          <SectionHead eyebrow="Lending network" title="Our lending partners" intro="We work with established housing finance companies to help you find a suitable option." />
          <Reveal delay={150}>
            <p className="mt-5 text-sm text-muted">Loan eligibility, sanction and disbursement are subject to the respective lender’s policies.</p>
          </Reveal>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {partners.map((p, i) => (
            <Reveal key={p.name} delay={i * 100} className="h-full">
              <article className="group flex h-full items-center gap-5 rounded-lg border border-line p-7 transition duration-300 hover:-translate-y-1 hover:border-navy-800/30 hover:shadow-[0_20px_40px_-24px_rgba(16,41,66,.4)]">
                <svg viewBox="0 0 80 80" className="h-16 w-16 shrink-0" aria-hidden="true">
                  <rect width="80" height="80" rx="14" fill={p.bg} />
                  <path d={p.d} fill="none" stroke={p.stroke} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <strong className="block text-lg font-bold leading-snug text-navy-900">{p.name}</strong>
                  <small className="mt-1 block text-sm text-muted">Housing finance</small>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { n: "01", title: "Consultation", body: "Discuss your requirements and financing needs." },
  { n: "02", title: "Application support", body: "Receive guidance on documentation and lender options." },
  { n: "03", title: "Lender processing", body: "Get assistance throughout the application journey." },
];

export function Process() {
  return (
    <section id="process" className="relative isolate overflow-hidden py-28 text-white">
      <ParallaxImage src={img(photos.signing)} speed={0.3} />
      <div className="absolute inset-0 -z-10 bg-navy-950/85" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHead light eyebrow="A simpler journey" title="From enquiry to disbursement" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 120} className="h-full">
              <div className="group h-full rounded-lg border border-white/15 bg-white/[0.06] p-8 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:bg-white/[0.1]">
                <div className="text-sm font-bold tracking-widest text-gold-400">STEP {s.n}</div>
                <h3 className="mt-4 text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 text-white/75">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ items, title = "Frequently asked questions" }: { items?: [string, string][]; title?: string }) {
  return (
    <section id="faq" className="mx-auto grid max-w-7xl scroll-mt-24 gap-12 px-6 py-24 lg:grid-cols-[1fr_1.5fr] lg:px-8">
      <SectionHead eyebrow="Questions" title={title} intro="Can’t find what you’re looking for? Reach out and an advisor will help." />
      <Reveal delay={100}><Faq items={items} /></Reveal>
    </section>
  );
}
