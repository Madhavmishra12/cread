"use client";
import { useState } from "react";
import { site } from "@/lib/site";

const docs = {
  Salaried: [
    ["Identity & address proof", "PAN card, Aadhaar, passport or voter ID"],
    ["Income proof", "Latest salary slips and Form 16"],
    ["Bank statements", "Recent statements showing salary credits"],
    ["Employment details", "Employer details and work experience"],
    ["Property documents", "Sale agreement, title documents and approvals"],
    ["Photographs", "Recent passport-size photographs"],
  ],
  "Self-employed": [
    ["Identity & address proof", "PAN card, Aadhaar, passport or voter ID"],
    ["Income tax returns", "ITRs with computation of income"],
    ["Business proof", "Registration, GST certificate or licence"],
    ["Financial statements", "Balance sheet and profit & loss statements"],
    ["Bank statements", "Recent business and personal statements"],
    ["Property documents", "Sale agreement, title documents and approvals"],
  ],
} as const;

export function DocumentsTabs() {
  const [tab, setTab] = useState<keyof typeof docs>("Salaried");
  return (
    <div>
      <div role="tablist" className="inline-flex gap-1 border-b border-line">
        {(Object.keys(docs) as (keyof typeof docs)[]).map((k) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
            className={`-mb-px border-b-2 px-6 py-3 text-[15px] font-semibold transition ${tab === k ? "border-gold-600 text-navy-900" : "border-transparent text-ink/60 hover:text-ink"}`}>
            {k}
          </button>
        ))}
      </div>
      <div key={tab} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {docs[tab].map(([t, b], i) => (
          <div key={t} className="fade-up group flex gap-4 rounded-lg border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-navy-800/30 hover:shadow-[0_20px_40px_-20px_rgba(16,41,66,.35)]" style={{ animationDelay: `${i * 60}ms`, animationDuration: ".6s" }}>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-paper font-bold text-navy-800 transition group-hover:bg-navy-900 group-hover:text-gold-400">{i + 1}</span>
            <div>
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-muted">{b}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">Lenders may ask for additional documents depending on your profile and property.</p>
    </div>
  );
}

export const generalFaqs: [string, string][] = [
  ["Is Credad Capital a lender?", "No. Credad Capital is a loan facilitation business, not a lender. We help you explore options and support your application; loan eligibility, sanction and disbursement are decided by the respective lender. No loan approval or rate is guaranteed."],
  ["Which loans can you help me with?", "We help with home loans, loans against property and home loan balance transfers."],
  ["What is a home loan balance transfer?", "A balance transfer moves your outstanding home loan from your current lender to another lender, typically to access a lower interest rate or better terms. Use our balance transfer calculator to estimate potential savings before you decide."],
  ["How is my EMI calculated?", "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1), where P is the loan amount, r is the monthly interest rate and n is the number of monthly instalments. Our calculator does this for you instantly."],
  ["What documents will I need?", "Typically identity and address proof, income proof, bank statements and property documents. See the documents checklist on each loan page; exact requirements vary by lender."],
  ["Do you store the details I enter on this website?", "This website does not store enquiry form details on a server. If you continue to WhatsApp, your entered details are shared through WhatsApp with Credad Capital for responding to your enquiry."],
  ["How do I get started?", `Fill in the consultation form, message us on WhatsApp or call ${site.phoneDisplay}. An advisor will discuss your requirements with you.`],
];

export function Faq({ items = generalFaqs }: { items?: [string, string][] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-line rounded-lg border border-line bg-white">
      {items.map(([q, a], i) => {
        const isOpen = open === i;
        return (
          <div key={q}>
            <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}
              className="group flex w-full items-center justify-between gap-6 px-7 py-6 text-left">
              <span className={`font-semibold transition ${isOpen ? "text-navy-900" : "text-ink/85 group-hover:text-ink"}`}>{q}</span>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition duration-300 ${isOpen ? "rotate-45 border-gold-500 bg-gold-500 text-navy-900" : "border-line group-hover:border-gold-500"}`}>+</span>
            </button>
            <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="px-7 pb-7 leading-relaxed text-muted">{a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
