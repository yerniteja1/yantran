"use client";

import { useState } from "react";
import Image from "next/image";
import Icon from "@/components/Icon";
import Tilt from "@/components/Tilt";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsApp";
import { CATEGORIES, DEMOS, type CategoryKey } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

/** "Pick your business" chips that filter the live demo grid. */
export default function BusinessDemos() {
  const [cat, setCat] = useState<CategoryKey | "all">("all");
  const shown = cat === "all" ? DEMOS : DEMOS.filter((d) => d.category === cat);

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-[14px] font-semibold transition-all duration-200 ${
      active
        ? "border-[#0F1B33] bg-[#0F1B33] text-white shadow-md"
        : "border-stone-200 bg-white text-[#0F1B33] hover:-translate-y-0.5 hover:border-[#0564bd] hover:text-[#0564bd]"
    }`;

  return (
    <section id="demos" className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-20 md:px-14">
      <Reveal className="mx-auto mb-10 max-w-2xl text-center">
        <span className="text-[12px] font-semibold uppercase tracking-widest text-[#0564bd]">Live demos</span>
        <h2 className="font-display mt-2 text-[30px] font-bold leading-[38px] tracking-tight text-[#0F1B33] md:text-[44px] md:leading-[52px]">
          What&rsquo;s your business?
        </h2>
        <p className="mt-3 text-[16px] leading-7 text-[#45506A]">
          Pick it and open a working website built for businesses like yours. Try it on your phone, then ask us for the same with your name and photos.
        </p>
      </Reveal>

      <div className="mb-10 flex flex-wrap justify-center gap-2.5" role="group" aria-label="Filter demos by business type">
        <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")} className={chip(cat === "all")}>
          All ({DEMOS.length})
        </button>
        {CATEGORIES.map((c) => (
          <button key={c.key} type="button" aria-pressed={cat === c.key} onClick={() => setCat(c.key)} className={chip(cat === c.key)}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {shown.map((d) => (
          <div key={`${cat}-${d.name}`} className="sd-deal w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
          <Tilt className="h-full" max={6}>
          <article
            className="demo-card group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-[0_6px_24px_rgba(15,27,51,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(15,27,51,0.12)]"
          >
            <a href={d.href} target="_blank" rel="noopener noreferrer" className="block bg-[#0F1B33] p-2 pb-0" tabIndex={-1} aria-hidden>
              <div className="flex gap-1.5 px-1.5 pb-2">
                <span className="h-2 w-2 rounded-full bg-white/30" />
                <span className="h-2 w-2 rounded-full bg-white/30" />
                <span className="h-2 w-2 rounded-full bg-white/30" />
              </div>
              <div className="zoom-img relative aspect-[1200/640] overflow-hidden rounded-t-lg bg-stone-200">
                <Image src={d.img} alt="" fill loading="lazy" sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 92vw" className="object-cover object-top" />
              </div>
            </a>
            <div className="flex flex-1 flex-col p-6">
              <span className="text-[12px] font-semibold uppercase tracking-widest text-[#0564bd]">{d.kind}</span>
              <h3 className="font-display mt-1 text-[22px] font-bold text-[#0F1B33]">{d.name}</h3>
              <p className="mt-2 text-[14px] leading-6 text-[#45506A]">{d.what}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {d.features.map((f) => (
                  <li key={f} className="rounded-full bg-stone-100 px-2.5 py-1 text-[12px] font-medium text-stone-700">
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                <a
                  href={d.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0F1B33] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#223052]"
                >
                  <span>Open live demo</span>
                  <Icon name="arrow-up-right" className="text-[16px]" />
                </a>
                <a
                  href={whatsappLink(`Hi Yantran, I saw the ${d.name} demo. I'd like a website like this for my ${d.kind.toLowerCase()}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#1FAF54]/40 bg-[#1FAF54]/10 px-4 py-2.5 text-[13px] font-semibold text-[#137a3a] transition-colors hover:bg-[#1FAF54]/20"
                >
                  <WhatsAppIcon className="text-[16px]" />
                  <span>Get this for me</span>
                </a>
              </div>
            </div>
          </article>
          </Tilt>
          </div>
        ))}
      </div>
      <p className="mt-8 text-center text-[13px] text-stone-500">
        These are concept demos, not client sites. Your site gets your own name, photos and prices.
      </p>
    </section>
  );
}
