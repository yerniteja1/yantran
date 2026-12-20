"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { DEMOS, HERO_DEMOS } from "@/lib/content";
import { motionAllowed } from "@/lib/motion";
import { WhatsAppIcon } from "@/components/WhatsApp";

const SLIDES = HERO_DEMOS.map((n) => DEMOS.find((d) => d.name === n)!);

/** What lands in the owner's WhatsApp from each demo (illustrative). */
const BOOKINGS: Record<string, string> = {
  "PLOT TO HOME": "Site visit · 1,800 sq ft, Premium",
  AUREL: "Interest registered · Black finish",
  KORA: "Table for 4 · Sat, 8:00 PM",
  GLOW: "Haircut + spa · Sun, 11:30 AM",
  SUVIDYA: "Campus visit · Mon, 10:00 AM",
};

/**
 * A laptop-style window and a phone, standing in 3D, cycling through demo
 * screenshots. Turns toward the mouse and flattens as you scroll away.
 * Writes CSS variables only, so moving the pointer never re-renders React.
 */
export default function HeroPreview() {
  const [i, setI] = useState(0);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (motionAllowed()) setI((n) => (n + 1) % SLIDES.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let frame = 0;
    const set = (k: string, v: number) => el.style.setProperty(k, v.toFixed(3));
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !motionAllowed()) return;
      set("--px", Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1)));
      set("--py", Math.max(-1, Math.min(1, (e.clientY / window.innerHeight) * 2 - 1)));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        set("--sp", motionAllowed() ? Math.min(1, window.scrollY / 640) : 0);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const cur = SLIDES[i];

  return (
    <div className="hero-preview relative mx-auto w-full max-w-[600px]">
      <div className="absolute -inset-8 -z-10 rounded-[40px] bg-gradient-to-tr from-[#12cdf7]/30 via-[#0564bd]/20 to-transparent blur-3xl" />
      <div ref={stage} className="hero-stage">
        <div className="hero-rig relative">
          {/* laptop window */}
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#1b2740] shadow-[0_40px_90px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <a
                href={cur.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-3 flex-1 truncate rounded-md bg-white/10 px-3 py-1 text-[12px] text-white/70 transition-colors hover:text-white"
              >
                {cur.href.replace("https://", "")}
              </a>
            </div>
            <div className="slide-stage relative aspect-[1200/640] w-full">
              {SLIDES.map((d, n) => (
                <div key={d.name} className={`absolute inset-0 ${n === i ? "slide-in" : "opacity-0"}`}>
                  <Image
                    src={d.img}
                    alt={n === i ? `${d.name} ${d.kind.toLowerCase()} demo website` : ""}
                    fill
                    priority={n === 0}
                    sizes="(min-width: 1024px) 600px, 92vw"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          </div>
          {/* WhatsApp booking notification floating in front */}
          <div
            key={cur.name}
            className="hero-ping absolute -bottom-7 -left-2 flex w-[min(78%,300px)] items-center gap-3 rounded-2xl border border-white/60 bg-white/95 p-3 pr-4 text-left shadow-[0_24px_50px_rgba(0,0,0,0.45)] backdrop-blur sm:-left-8"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1FAF54] text-white">
              <WhatsAppIcon className="text-[22px]" />
            </span>
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500">New booking · {cur.kind}</span>
              <span className="block truncate text-[14px] font-semibold text-[#0F1B33]">{BOOKINGS[cur.name]}</span>
            </span>
          </div>
        </div>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Demo previews">
        {SLIDES.map((d, n) => (
          <button
            key={d.name}
            role="tab"
            aria-selected={n === i}
            aria-label={`Show ${d.kind} demo`}
            onClick={() => setI(n)}
            className={`whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
              n === i ? "bg-white text-[#0F1B33]" : "bg-white/10 text-white/70 hover:bg-white/20"
            }`}
          >
            {d.kind}
          </button>
        ))}
      </div>
    </div>
  );
}
