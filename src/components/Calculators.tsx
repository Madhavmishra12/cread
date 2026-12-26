"use client";
import { useMemo, useState } from "react";
import { useAnimatedNumber } from "./Motion";

const inr = (n: number) =>
  n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const compact = (n: number) => {
  const a = Math.abs(n);
  if (a >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (a >= 1e5) return `₹${(n / 1e5).toFixed(2)} L`;
  return inr(n);
};
const emiOf = (p: number, annual: number, months: number) => {
  const r = annual / 1200;
  return r ? (p * r) / (1 - Math.pow(1 + r, -months)) : p / months;
};
const valid = (...xs: number[]) => xs.every((x) => Number.isFinite(x) && x > 0);

type FieldProps = {
  id: string; label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; unit: string; minLabel: string; maxLabel: string;
};

function Field({ id, label, value, min, max, step, onChange, unit, minLabel, maxLabel }: FieldProps) {
  const clamped = Number.isFinite(value) ? Math.min(Math.max(value, min), max) : min;
  const pct = ((clamped - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className="text-sm font-semibold text-ink">{label}</label>
        <div className="flex items-center rounded-lg border border-line bg-paper/60 px-3 py-1.5 transition focus-within:border-gold-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-gold-400/25">
          {unit === "₹" && <span className="mr-1 text-sm text-muted">₹</span>}
          <input
            id={id} type="number" min={min} max={max} step={step}
            value={Number.isFinite(value) ? value : ""}
            onChange={(e) => onChange(e.target.value === "" ? NaN : +e.target.value)}
            className="w-28 bg-transparent text-right font-semibold tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
          />
          {unit !== "₹" && <span className="ml-1 text-sm text-muted">{unit}</span>}
        </div>
      </div>
      <input
        aria-label={`${label} slider`} type="range" min={min} max={max} step={step} value={clamped}
        onChange={(e) => onChange(+e.target.value)} className="mt-4 w-full"
        style={{ ["--pct" as string]: `${pct}%` }}
      />
      <div className="mt-2 flex justify-between text-xs text-muted"><span>{minLabel}</span><span>{maxLabel}</span></div>
    </div>
  );
}

function Big({ value, fallback = "—" }: { value: number | null; fallback?: string }) {
  const v = useAnimatedNumber(value ?? 0);
  return <>{value === null ? fallback : inr(v)}</>;
}

function Row({ swatch, label, value, strong }: { swatch?: string; label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="flex items-center gap-2 text-white/70">{swatch && <span className={`h-2.5 w-2.5 rounded-full ${swatch}`} />}{label}</dt>
      <dd className={`tabular-nums ${strong ? "text-base font-bold text-white" : "font-semibold"}`}>{value}</dd>
    </div>
  );
}

function ResultCard({ title, value, children }: { title: string; value: number | null; children: React.ReactNode }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-lg bg-navy-800 p-8 text-white sm:p-10" aria-live="polite">
      <div className="text-sm text-white/70">{title}</div>
      <div className="mt-1 text-5xl font-bold tabular-nums tracking-tight text-gold-400 sm:text-[52px]"><Big value={value} /></div>
      {value === null && <p className="mt-3 text-sm text-white/70">Enter valid values</p>}
      <div className="mt-8 flex-1">{children}</div>
      <a href="#enquire" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold-500 px-6 py-3.5 font-semibold text-navy-900 transition hover:bg-gold-400">
        Discuss this with an advisor →
      </a>
      <p className="mt-4 text-xs text-white/55">Illustrative calculation only. Actual rates and charges depend on lender approval.</p>
    </div>
  );
}

const panel = "space-y-9 rounded-lg border border-line bg-white p-7 shadow-sm sm:p-10";

function Emi() {
  const [p, setP] = useState(5000000), [rate, setRate] = useState(8.5), [years, setYears] = useState(20);
  const res = useMemo(() => {
    if (!valid(p, years) || !(rate >= 0 && rate <= 100) || years > 40) return null;
    const n = years * 12, emi = emiOf(p, rate, n), total = emi * n;
    // yearly principal/interest split
    const r = rate / 1200; let bal = p; const yearly: { pr: number; int: number }[] = [];
    for (let y = 0; y < years; y++) {
      let pr = 0, int = 0;
      for (let m = 0; m < 12; m++) { const i = bal * r; int += i; pr += emi - i; bal -= emi - i; }
      yearly.push({ pr, int });
    }
    return { emi, total, interest: total - p, share: p / total, yearly };
  }, [p, rate, years]);
  const R = 62, C = 2 * Math.PI * R;
  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className={panel}>
        <Field id="emi-p" label="Loan amount" value={p} min={100000} max={100000000} step={100000} onChange={setP} unit="₹" minLabel="₹1 L" maxLabel="₹10 Cr" />
        <Field id="emi-r" label="Annual interest rate" value={rate} min={1} max={20} step={0.05} onChange={setRate} unit="%" minLabel="1%" maxLabel="20%" />
        <Field id="emi-y" label="Tenure" value={years} min={1} max={40} step={1} onChange={setYears} unit="yrs" minLabel="1 yr" maxLabel="40 yrs" />
        {res && (
          <div>
            <div className="mb-3 flex items-center justify-between text-xs font-semibold text-muted">
              <span>Yearly repayment split</span>
              <span className="flex gap-3"><span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-navy-800" />Principal</span><span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-gold-500" />Interest</span></span>
            </div>
            <div className="flex h-28 items-end gap-[3px]">
              {res.yearly.map((y, i) => (
                <div key={i} title={`Year ${i + 1}: principal ${compact(y.pr)}, interest ${compact(y.int)}`} className="group flex flex-1 flex-col justify-end overflow-hidden rounded-t-sm transition hover:opacity-80" style={{ height: "100%" }}>
                  <div className="bg-gold-500 transition-all duration-500" style={{ height: `${(y.int / (res.emi * 12)) * 100}%` }} />
                  <div className="bg-navy-800 transition-all duration-500" style={{ height: `${(y.pr / (res.emi * 12)) * 100}%` }} />
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted"><span>Year 1</span><span>Year {years}</span></div>
          </div>
        )}
      </div>
      <ResultCard title="Estimated monthly EMI" value={res?.emi ?? null}>
        <div className="flex flex-col items-center gap-8 sm:flex-row">
          <svg viewBox="0 0 160 160" className="h-40 w-40 shrink-0 -rotate-90" role="img" aria-label="Principal versus interest">
            <circle cx="80" cy="80" r={R} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="20" />
            <circle cx="80" cy="80" r={R} fill="none" stroke="#e3c38c" strokeWidth="20" strokeLinecap="round"
              strokeDasharray={`${C} ${C}`} strokeDashoffset={C - (res ? res.share : 1) * C} className="transition-[stroke-dashoffset] duration-700" />
          </svg>
          <dl className="w-full space-y-4 text-sm">
            <Row swatch="bg-gold-400" label="Principal" value={res ? compact(p) : "—"} />
            <Row swatch="bg-white/25" label="Total interest" value={res ? compact(res.interest) : "—"} />
            <div className="border-t border-white/10 pt-4"><Row label="Total repayment" value={res ? inr(res.total) : "—"} strong /></div>
          </dl>
        </div>
      </ResultCard>
    </div>
  );
}

function Eligibility() {
  const [income, setIncome] = useState(100000), [existing, setExisting] = useState(0);
  const [rate, setRate] = useState(8.5), [years, setYears] = useState(20);
  const FOIR = 0.5;
  const res = useMemo(() => {
    if (!valid(income, rate, years) || !(existing >= 0)) return null;
    const maxEmi = income * FOIR - existing;
    if (maxEmi <= 0) return { loan: 0, maxEmi: 0 };
    const r = rate / 1200, n = years * 12;
    return { loan: (maxEmi * (1 - Math.pow(1 + r, -n))) / r, maxEmi };
  }, [income, existing, rate, years]);
  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className={panel}>
        <Field id="el-i" label="Net monthly income" value={income} min={15000} max={2000000} step={5000} onChange={setIncome} unit="₹" minLabel="₹15K" maxLabel="₹20 L" />
        <Field id="el-e" label="Existing monthly EMIs" value={existing} min={0} max={1000000} step={1000} onChange={setExisting} unit="₹" minLabel="₹0" maxLabel="₹10 L" />
        <Field id="el-r" label="Expected interest rate" value={rate} min={1} max={20} step={0.05} onChange={setRate} unit="%" minLabel="1%" maxLabel="20%" />
        <Field id="el-y" label="Tenure" value={years} min={1} max={40} step={1} onChange={setYears} unit="yrs" minLabel="1 yr" maxLabel="40 yrs" />
      </div>
      <ResultCard title="You may be eligible for up to" value={res?.loan ?? null}>
        <dl className="space-y-4 text-sm">
          <Row swatch="bg-gold-400" label="Affordable monthly EMI" value={res ? inr(res.maxEmi) : "—"} />
          <Row swatch="bg-white/25" label="Assumed income-to-EMI limit" value="50%" />
        </dl>
        <p className="mt-6 rounded-md bg-white/5 p-4 text-xs leading-relaxed text-white/60">
          Lenders also consider credit score, age, employment type and property value. This is a rough guide, not a sanction.
        </p>
      </ResultCard>
    </div>
  );
}

function BalanceTransfer() {
  const [out, setOut] = useState(4000000), [cur, setCur] = useState(9.5), [next, setNext] = useState(8.5), [years, setYears] = useState(15);
  const res = useMemo(() => {
    if (!valid(out, cur, next, years)) return null;
    const n = years * 12, a = emiOf(out, cur, n), b = emiOf(out, next, n);
    return { a, b, monthly: a - b, total: (a - b) * n };
  }, [out, cur, next, years]);
  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className={panel}>
        <Field id="bt-o" label="Outstanding loan amount" value={out} min={100000} max={100000000} step={100000} onChange={setOut} unit="₹" minLabel="₹1 L" maxLabel="₹10 Cr" />
        <Field id="bt-c" label="Current interest rate" value={cur} min={1} max={20} step={0.05} onChange={setCur} unit="%" minLabel="1%" maxLabel="20%" />
        <Field id="bt-n" label="New interest rate" value={next} min={1} max={20} step={0.05} onChange={setNext} unit="%" minLabel="1%" maxLabel="20%" />
        <Field id="bt-y" label="Remaining tenure" value={years} min={1} max={40} step={1} onChange={setYears} unit="yrs" minLabel="1 yr" maxLabel="40 yrs" />
      </div>
      <ResultCard title="Potential total interest saving" value={res ? Math.max(0, res.total) : null}>
        <dl className="space-y-4 text-sm">
          <Row swatch="bg-white/25" label="Current EMI" value={res ? inr(res.a) : "—"} />
          <Row swatch="bg-gold-400" label="New EMI" value={res ? inr(res.b) : "—"} />
          <div className="border-t border-white/10 pt-4"><Row label="Monthly saving" value={res ? inr(Math.max(0, res.monthly)) : "—"} strong /></div>
        </dl>
        {res && res.monthly <= 0 && <p className="mt-4 text-xs text-gold-300">The new rate is not lower than your current rate, so there is no saving.</p>}
        <p className="mt-4 text-xs text-white/55">Excludes processing fees and other transfer charges.</p>
      </ResultCard>
    </div>
  );
}

const tabs = [
  { id: "emi", label: "EMI calculator", C: Emi },
  { id: "elig", label: "Eligibility", C: Eligibility },
  { id: "bt", label: "Balance transfer savings", C: BalanceTransfer },
];

export function Calculators({ initial = "emi" }: { initial?: "emi" | "elig" | "bt" }) {
  const [tab, setTab] = useState<string>(initial);
  const active = tabs.find((t) => t.id === tab)!;
  return (
    <div>
      <div role="tablist" className="inline-flex flex-wrap gap-1 border-b border-line">
        {tabs.map((t) => (
          <button
            key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
            className={`-mb-px border-b-2 px-5 py-3 text-[15px] font-semibold transition ${tab === t.id ? "border-gold-600 text-navy-900" : "border-transparent text-ink/60 hover:text-ink"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div key={tab} role="tabpanel" className="fade-up mt-8" style={{ animationDuration: ".5s" }}>
        <active.C />
      </div>
    </div>
  );
}
