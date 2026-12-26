"use client";
import { useRef, useState, type FormEvent } from "react";
import { loanTypes, site, whatsappLink, type LoanType } from "@/lib/site";

const inputCls =
  "w-full rounded-md border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-muted/60 focus:border-gold-600 focus:ring-4 focus:ring-gold-400/25";

export function EnquiryForm({ defaultType = "Home loan", flat = false }: { defaultType?: LoanType; flat?: boolean }) {
  const [type, setType] = useState<LoanType>(defaultType);
  const formRef = useRef<HTMLFormElement>(null);

  function message() {
    const f = new FormData(formRef.current!);
    return [
      "Hello Credad Capital, I would like a loan consultation.",
      `Name: ${f.get("name")}`,
      `Mobile: ${f.get("phone")}`,
      `Loan: ${type}`,
      `Amount: ₹${Number(f.get("amount")).toLocaleString("en-IN")}`,
    ].join("\n");
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    window.location.href = whatsappLink(message());
  }

  function sendEmail() {
    const form = formRef.current!;
    if (!form.reportValidity()) return;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Loan consultation: ${type}`)}&body=${encodeURIComponent(message())}`;
  }

  return (
    <form
      id="enquire"
      ref={formRef}
      onSubmit={onSubmit}
      className={`relative scroll-mt-32 rounded-xl bg-white p-7 text-ink sm:p-9 ${flat ? "border border-line" : "border-t-4 border-gold-600 shadow-[0_24px_60px_-20px_rgba(0,0,0,.5)]"}`}
    >
      <div className="eyebrow">Get started</div>
      <h2 className="mt-2 text-[28px] font-bold tracking-tight text-navy-900">Request a consultation</h2>
      <p className="mt-1 text-sm text-muted">Takes less than a minute.</p>

      <fieldset className="mt-6">
        <legend className="mb-2 text-[13px] font-semibold">Loan requirement</legend>
        <div className="grid grid-cols-3 gap-2">
          {loanTypes.map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => setType(t)}
              aria-pressed={type === t}
              className={`rounded-md border px-2 py-2.5 text-[12.5px] font-semibold leading-tight transition ${
                type === t ? "border-navy-900 bg-navy-900 text-white" : "border-line text-ink/75 hover:border-navy-800/40"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-[13px] font-semibold">Full name</label>
          <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={inputCls} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-[13px] font-semibold">Mobile number</label>
            <input id="phone" name="phone" type="tel" inputMode="numeric" pattern="[0-9]{10}" title="10-digit mobile number" required autoComplete="tel" placeholder="10-digit number" className={inputCls} />
          </div>
          <div>
            <label htmlFor="amount" className="mb-1.5 block text-[13px] font-semibold">Loan amount (₹)</label>
            <input id="amount" name="amount" type="number" min={1} required placeholder="e.g. 5000000" className={inputCls} />
          </div>
        </div>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-muted">
        By continuing, you choose to share these details with Credad Capital via WhatsApp or email.
      </p>
      <button className="group mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-[#147c49] px-6 py-4 font-semibold text-white transition hover:bg-[#0f6b3e]">
        <WhatsAppIcon /> Continue on WhatsApp
        <span className="transition group-hover:translate-x-1">→</span>
      </button>
      <button type="button" onClick={sendEmail} className="mt-3 w-full text-center text-sm font-semibold text-navy-800 underline-offset-4 hover:underline">
        Prefer email? Send these details by email
      </button>
    </form>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM12 0a12 12 0 0 0-10.3 18L0 24l6.2-1.6A12 12 0 1 0 12 0z" />
    </svg>
  );
}
