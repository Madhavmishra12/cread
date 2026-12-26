import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { img } from "@/lib/site";

export function PageHero({ photo, eyebrow, title, intro, crumbs, children }: {
  photo: string; eyebrow: string; title: string; intro?: string; crumbs: { href?: string; label: string }[]; children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-white">
      <div className="absolute inset-0 -z-10">
        <Image src={img(photo, 2400)} alt="" fill priority sizes="100vw" className="kenburns object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/35" />
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <nav aria-label="Breadcrumb" className="fade-up text-sm text-white/65">
          <ol className="flex flex-wrap items-center gap-2">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {c.href ? <Link href={c.href} className="transition hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <div className="fade-up mt-8 text-[13px] font-semibold uppercase tracking-[0.16em] text-gold-400" style={{ animationDelay: "80ms" }}>{eyebrow}</div>
        <h1 className="fade-up mt-4 max-w-3xl text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl" style={{ animationDelay: "160ms" }}>{title}</h1>
        {intro && <p className="fade-up mt-6 max-w-2xl text-lg leading-relaxed text-white/80" style={{ animationDelay: "240ms" }}>{intro}</p>}
        {children && <div className="fade-up mt-9" style={{ animationDelay: "320ms" }}>{children}</div>}
      </div>
    </section>
  );
}
