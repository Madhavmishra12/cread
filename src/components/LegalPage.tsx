import type { ReactNode } from "react";
import Link from "next/link";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-white/65">
            <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> <span className="text-white">{title}</span>
          </nav>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-3 text-white/65">Last updated: {updated}</p>
        </div>
      </section>
      <article className="mx-auto max-w-4xl px-6 py-16 text-[17px] leading-relaxed text-ink/85 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-navy-900 [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_a]:font-semibold [&_a]:text-navy-800 [&_a]:underline">
        {children}
      </article>
    </>
  );
}
