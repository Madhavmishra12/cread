import Link from "next/link";
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="10" fill="#091b30" />
      <path d="M11 21 24 10l13 11" fill="none" stroke="#c9a05e" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30.1 24.9A8 8 0 1 0 30.1 35.1" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="24" cy="30" r="2.3" fill="#c9a05e" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Credad Capital home" className="inline-flex items-center gap-3">
      <LogoMark className={`h-10 w-10 rounded-[10px] ${light ? "ring-1 ring-gold-600/60" : ""}`} />
      <span className="flex flex-col leading-none">
        <span className={`text-[25px] font-bold tracking-[-0.03em] ${light ? "text-white" : "text-navy-900"}`}>
          Cred<span className="text-[#b28b49]">ad</span>
        </span>
        <span className={`mt-1 text-[10px] font-semibold tracking-[0.42em] ${light ? "text-white/60" : "text-muted"}`}>
          CAPITAL
        </span>
      </span>
    </Link>
  );
}
