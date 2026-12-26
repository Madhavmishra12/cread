import { EnquiryForm } from "./EnquiryForm";
import { img, photos, site } from "@/lib/site";
import Image from "next/image";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-navy-900 text-white">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src={img(photos.heroApartments, 2400)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="kenburns object-cover"
        />
      </div>
      {/* overlay keeps text readable while the photo shows through on the right */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-900/40" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy-950/70 to-transparent" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:min-h-[min(calc(100svh-140px),820px)] lg:grid-cols-[1.2fr_1fr] lg:px-8 lg:py-24">
        <div>
          <div className="fade-up text-[13px] font-semibold uppercase tracking-[0.16em] text-gold-400">
            {site.tagline}
          </div>
          <h1 className="fade-up mt-5 text-balance text-[44px] font-bold sm:text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-[68px]" style={{ animationDelay: "120ms" }}>
            Financing your <br className="hidden sm:block" />
            next big step.
          </h1>
          <p className="fade-up mt-6 max-w-xl text-lg leading-relaxed text-white/80" style={{ animationDelay: "240ms" }}>
            Find a home financing solution that fits your needs. From your first home to unlocking the value of your
            property, Credad Capital helps you navigate the loan process with clarity.
          </p>
          <div className="fade-up mt-9 flex flex-wrap gap-3" style={{ animationDelay: "360ms" }}>
            <a href="#enquire" className="group inline-flex items-center gap-2 rounded-md bg-gold-500 px-7 py-4 font-semibold text-navy-900 transition hover:bg-gold-400">
              Explore your loan options <span className="transition group-hover:translate-x-1">→</span>
            </a>
            <a href="/calculators" className="inline-flex items-center gap-2 rounded-md border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-navy-900">
              Calculate your EMI
            </a>
          </div>
          <div className="fade-up mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-8 text-sm text-white/75" style={{ animationDelay: "480ms" }}>
            <span className="font-semibold text-white">Lending partners:</span>
            <span>Grihum Housing Finance</span>
            <span className="hidden h-4 w-px bg-white/25 sm:block" />
            <span>Capri Global Housing Finance</span>
          </div>
        </div>

        <div className="fade-up" style={{ animationDelay: "300ms" }}>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}

const trust = [
  { t: "Three loan solutions", b: "Home loans, LAP and balance transfer", d: "M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6" },
  { t: "Established lenders", b: "Housing finance partners", d: "M12 3 3 8v2h18V8zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18" },
  { t: "Documentation help", b: "Know what to prepare", d: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M9 14l2 2 4-4" },
  { t: "Talk to an advisor", b: "By phone or WhatsApp", d: "M21 12a8 8 0 0 1-11.8 7L3 21l2-6.2A8 8 0 1 1 21 12z" },
];

export function TrustBar() {
  return (
    <div className="relative z-10 border-b border-line bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-line px-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:px-8">
        {trust.map((x) => (
          <div key={x.t} className="group flex items-center gap-4 py-5 sm:py-7 lg:px-6 lg:first:pl-0">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-paper text-navy-800 transition group-hover:bg-navy-900 group-hover:text-gold-400">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={x.d} /></svg>
            </span>
            <div>
              <div className="text-[15px] font-semibold text-ink">{x.t}</div>
              <div className="text-sm text-muted">{x.b}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
