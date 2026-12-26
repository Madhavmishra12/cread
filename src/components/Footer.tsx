import Link from "next/link";
import { img, photos, products, site, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";
import { PhoneIcon } from "./Header";
import { WhatsAppIcon } from "./EnquiryForm";
import { ParallaxImage } from "./Motion";
import { Reveal } from "./Reveal";

export function ContactBand() {
  return (
    <section className="relative isolate overflow-hidden py-24 text-white">
      <ParallaxImage src={img(photos.seaLink)} speed={0.25} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-900/55" />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:px-8">
        <Reveal>
          <div className="eyebrow !text-gold-400">Get in touch</div>
          <h2 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Let’s discuss your financing requirements.</h2>
          <p className="mt-4 max-w-lg text-lg text-white/80">Talk to an advisor about home loans, balance transfers or loans against property.</p>
        </Reveal>
        <Reveal delay={120}>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
            <a href={`tel:${site.phone}`} className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-500 px-7 py-4 font-semibold text-navy-900 transition hover:bg-gold-400">
              <PhoneIcon /> Call {site.phoneDisplay}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-md border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-navy-900">
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const cols = [
  { h: "Loans", links: products.map((p) => ({ href: `/${p.slug}`, label: p.title })) },
  {
    h: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/calculators", label: "Loan calculators" },
      { href: "/#faq", label: "FAQs" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    h: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of use" },
    ],
  },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-navy-950 pt-20 text-sm text-white/65">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Logo light />
          <p className="mt-6 max-w-sm leading-relaxed">
            Credad Capital helps you explore home loans, balance transfers and loans against property.
          </p>
          <ul className="mt-6 space-y-2">
            <li><a href={`tel:${site.phone}`} className="font-semibold text-white transition hover:text-gold-300">{site.phoneDisplay}</a></li>
            <li><a href={`mailto:${site.email}`} className="transition hover:text-white">{site.email}</a></li>
          </ul>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">{c.h}</h3>
            <ul className="mt-5 space-y-3">
              {c.links.map((l) => (
                <li key={l.href}><Link href={l.href} className="transition hover:text-white">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="border-t border-white/10 py-6 text-[13px] leading-relaxed text-white/50">
          <strong className="text-white/70">Disclaimer:</strong> Operated by Credad Capital. Credad Capital is a loan
          facilitation business, not a lender. No loan approval or rate is guaranteed. Loan eligibility, sanction and
          disbursement are subject to the respective lender’s policies. Calculator results are illustrative only.
        </div>
        <div className="flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-white/45 sm:flex-row">
          <span>© 2026 Credad Capital. All rights reserved.</span>
          <span>Images: Unsplash</span>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener"
      aria-label="WhatsApp us"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#147c49] p-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#0f6b3e] sm:px-5 sm:py-3.5"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden sm:inline">WhatsApp us</span>
    </a>
  );
}
