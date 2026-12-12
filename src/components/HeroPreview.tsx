"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { DEMOS, HERO_DEMOS } from "@/lib/content";
import { motionAllowed } from "@/lib/motion";

const SLIDES = HERO_DEMOS.map((n) => DEMOS.find((d) => d.name === n)!);

/** A browser window that cycles through live demo screenshots. */
export default function HeroPreview() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (motionAllowed()) setI((n) => (n + 1) % SLIDES.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, []);

  const cur = SLIDES[i];

  return (
    <div className="hero-preview relative mx-auto w-full max-w-[600px]">
      <div className="absolute -inset-8 -z-10 rounded-[40px] bg-gradient-to-tr from-[#12cdf7]/30 via-[#0564bd]/20 to-transparent blur-3xl" />
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#1b2740] shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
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
        <div className="relative aspect-[1200/640] w-full">
          {SLIDES.map((d, n) => (
            <Image
              key={d.name}
              src={d.img}
              alt={`${d.name} ${d.kind.toLowerCase()} demo website`}
              fill
              priority={n === 0}
              sizes="(min-width: 1024px) 600px, 92vw"
              className={`object-cover object-top transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-2" role="tablist" aria-label="Demo previews">
        {SLIDES.map((d, n) => (
          <button
            key={d.name}
            role="tab"
            aria-selected={n === i}
            aria-label={`Show ${d.kind} demo`}
            onClick={() => setI(n)}
            className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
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
