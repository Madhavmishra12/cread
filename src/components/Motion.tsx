"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Full-bleed background photo that moves slower than the page while scrolling.
 * Put it as the first child of a `relative overflow-hidden` section.
 */
export function ParallaxImage({ src, alt = "", speed = 0.25, priority = false, className = "" }: { src: string; alt?: string; speed?: number; priority?: boolean; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced()) return;
    let raf = 0;
    const update = () => {
      const el = wrap.current, im = img.current;
      if (!el || !im) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      const o = r.top + r.height / 2 - window.innerHeight / 2;
      im.style.transform = `translate3d(0, ${(o * -speed).toFixed(1)}px, 0)`;
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [speed]);
  return (
    <div ref={wrap} className={`absolute inset-0 -z-10 overflow-hidden ${className}`} aria-hidden={alt ? undefined : true}>
      <div ref={img} className="absolute -inset-y-[20%] inset-x-0 will-change-transform">
        <Image src={src} alt={alt} fill priority={priority} sizes="100vw" className="object-cover" />
      </div>
    </div>
  );
}

/** Thin gold bar showing page scroll progress. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div ref={ref} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-gold-600" />;
}

/** Smoothly animates a number toward its target. */
export function useAnimatedNumber(target: number, duration = 500) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (!Number.isFinite(target)) return;
    const start = performance.now(), a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / duration), e = 1 - Math.pow(1 - k, 3);
      const v = a + (target - a) * e;
      setValue(v);
      from.current = v;
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

