import { EnquiryForm, WhatsAppIcon } from "./EnquiryForm";
import { PhoneIcon } from "./Header";
import { Reveal } from "./Reveal";
import { site, whatsappLink, type LoanType } from "@/lib/site";

export function EnquirySection({ defaultType, title = "Speak to an advisor today" }: { defaultType?: LoanType; title?: string }) {
  const options = [
    { href: `tel:${site.phone}`, label: "Call us", value: site.phoneDisplay, icon: <PhoneIcon className="h-5 w-5" /> },
    { href: whatsappLink(), label: "WhatsApp", value: "Chat with an advisor", icon: <WhatsAppIcon />, ext: true },
    {
      href: `mailto:${site.email}`, label: "Email", value: site.email,
      icon: <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>,
    },
  ];
  return (
    <section className="bg-[#eef2f7] py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:px-8">
        <Reveal>
          <div className="eyebrow">Get started</div>
          <h2 className="mt-3 text-[34px] font-bold leading-[1.15] tracking-tight text-navy-900 sm:text-[42px]">{title}</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
            Share a few details and an advisor will get back to you to discuss your requirements.
          </p>
          <div className="mt-10 space-y-4">
            {options.map((o) => (
              <a key={o.label} href={o.href} {...(o.ext ? { target: "_blank", rel: "noopener" } : {})}
                className="group flex items-center gap-4 rounded-lg border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-navy-800/30 hover:shadow-[0_16px_32px_-20px_rgba(16,41,66,.4)]">
                <span className="grid h-12 w-12 place-items-center rounded-md bg-navy-900 text-gold-400">{o.icon}</span>
                <span>
                  <span className="block text-sm text-muted">{o.label}</span>
                  <span className="block font-semibold text-navy-900">{o.value}</span>
                </span>
                <span className="ml-auto text-navy-800 transition group-hover:translate-x-1">→</span>
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <EnquiryForm defaultType={defaultType} flat />
        </Reveal>
      </div>
    </section>
  );
}
