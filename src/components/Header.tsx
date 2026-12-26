"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { img, nav, products, site } from "@/lib/site";
import { Logo } from "./Logo";
import { ScrollProgress } from "./Motion";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (y > 400 && y > last.current + 4) setHidden(true);
      else if (y < last.current - 4 || y < 400) setHidden(false);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close menus on navigation
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
    setMenu(false);
  }

  const isLoanPage = products.some((p) => pathname === `/${p.slug}`);
  const linkCls = (active: boolean) =>
    `relative py-2 transition after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-gold-600 after:transition-transform after:duration-300 ${
      active ? "text-navy-900 after:scale-x-100" : "text-ink/70 after:scale-x-0 hover:text-navy-900 hover:after:scale-x-100"
    }`;

  return (
    <>
      <ScrollProgress />
      <div className="hidden bg-navy-950 text-[13px] text-white/70 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 lg:px-8">
          <span>Home loans · Loan against property · Balance transfer</span>
          <div className="flex gap-6">
            <a href={`tel:${site.phone}`} className="transition hover:text-gold-300">{site.phoneDisplay}</a>
            <a href={`mailto:${site.email}`} className="transition hover:text-gold-300">{site.email}</a>
          </div>
        </div>
      </div>
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${hidden && !open && !menu ? "-translate-y-full" : ""} ${
          scrolled ? "bg-white/90 shadow-[0_8px_30px_rgba(16,41,66,.08)] backdrop-blur-xl" : "bg-white"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3.5 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-8 text-[14.5px] font-medium lg:flex" aria-label="Main">
            <div className="relative" onMouseEnter={() => setMenu(true)} onMouseLeave={() => setMenu(false)}>
              <button
                className={`${linkCls(isLoanPage)} flex items-center gap-1.5`}
                aria-expanded={menu}
                onClick={() => setMenu((v) => !v)}
              >
                Loans
                <svg viewBox="0 0 20 20" className={`h-4 w-4 transition ${menu ? "rotate-180" : ""}`} fill="currentColor" aria-hidden="true"><path d="M5.2 7.2a.75.75 0 0 1 1.06 0L10 10.94l3.74-3.74a.75.75 0 1 1 1.06 1.06l-4.27 4.27a.75.75 0 0 1-1.06 0L5.2 8.26a.75.75 0 0 1 0-1.06z" /></svg>
              </button>
              <div className={`absolute left-1/2 top-full w-[720px] -translate-x-1/2 pt-4 transition duration-200 ${menu ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}>
                <div className="grid grid-cols-3 gap-4 rounded-lg border border-line bg-white p-4 shadow-[0_30px_60px_-20px_rgba(16,41,66,.35)]">
                  {products.map((p) => (
                    <Link key={p.slug} href={`/${p.slug}`} className="group rounded-md p-2 transition hover:bg-paper">
                      <div className="relative h-28 overflow-hidden rounded-md">
                        <Image src={img(p.photo, 500)} alt="" fill sizes="240px" className="object-cover transition duration-500 group-hover:scale-105" />
                      </div>
                      <div className="mt-3 font-semibold text-navy-900">{p.title}</div>
                      <p className="mt-1 text-[13px] leading-snug text-muted">{p.short}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className={linkCls(pathname === n.href)}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href={`tel:${site.phone}`} className="hidden items-center gap-2 text-sm font-semibold text-navy-900 xl:inline-flex">
              <PhoneIcon /> {site.phoneDisplay}
            </a>
            <a href="#enquire" className="hidden items-center gap-2 rounded-md bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-700 sm:inline-flex">
              Apply now
            </a>
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-md border border-line lg:hidden"
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 top-0 h-0.5 w-5 bg-ink transition ${open ? "translate-y-[5px] rotate-45" : ""}`} />
                <span className={`absolute bottom-0 left-0 h-0.5 w-5 bg-ink transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
        <div className={`overflow-hidden bg-white transition-[max-height] duration-300 lg:hidden ${open ? "max-h-[40rem] border-t border-line" : "max-h-0"}`}>
          <nav className="flex flex-col px-6 py-3" aria-label="Mobile">
            <div className="py-2 text-xs font-semibold uppercase tracking-wider text-muted">Loans</div>
            {products.map((p) => (
              <Link key={p.slug} href={`/${p.slug}`} onClick={() => setOpen(false)} className="border-b border-line/70 py-3 font-medium">
                {p.title}
              </Link>
            ))}
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-line/70 py-3 font-medium last:border-0">
                {n.label}
              </Link>
            ))}
            <a href={`tel:${site.phone}`} className="my-3 rounded-md bg-navy-900 py-3 text-center font-semibold text-white">
              Call {site.phoneDisplay}
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}

export function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}
