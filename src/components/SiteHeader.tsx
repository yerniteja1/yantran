"use client";

import { useEffect, useState } from "react";
import { NAV, whatsappLink } from "@/lib/site";
import Icon from "@/components/Icon";
import { WhatsAppIcon } from "@/components/WhatsApp";
import Image from "next/image";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setShowTop(window.scrollY > 700);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scrollspy — highlight the nav link for the section in view
  useEffect(() => {
    const sections = NAV.map((l) => document.getElementById(l.href.slice(1))).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-24 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-[#0F1B33] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0564bd] hover:shadow-lg ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <Icon name="arrow-up" className="text-xl" />
      </button>

      <header
        className={`fixed left-0 right-0 top-0 z-50 w-full border-b backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "border-stone-200 bg-[#FBF9F6]/95 shadow-[0_4px_20px_rgba(15,27,51,0.06)]"
            : "border-stone-200/80 bg-[#FBF9F6]/85"
        }`}
      >
        <div className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-[height] duration-300 md:px-14 ${scrolled ? "h-16" : "h-20"}`}>
          <a href="#" className="group flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
            <Image src="/logo.svg" alt="" width={44} height={44} priority className="h-11 w-11 transition-transform duration-700 group-hover:[transform:perspective(300px)_rotateY(-28deg)_rotateX(8deg)_scale(1.08)]" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[22px] font-bold tracking-tight text-[#0F1B33]">Yantran</span>
              <span className="mt-1 hidden text-[9px] font-semibold uppercase tracking-[0.18em] text-stone-500 sm:block">Websites · Vizag</span>
            </span>
          </a>
          <nav className="hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-8" aria-label="Primary">
            {NAV.map((l) => (
              <a
                key={l.label}
                href={l.href}
                aria-current={active === l.href ? "true" : undefined}
                className={`pb-0.5 text-[14px] transition-colors duration-200 ${
                  active === l.href
                    ? "border-b-2 border-[#0F1B33] font-bold text-[#0F1B33]"
                    : "font-semibold text-[#45506A] hover:text-[#0F1B33]"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 rounded-full bg-[#1FAF54] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_4px_16px_rgba(31,175,84,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#189748] sm:inline-flex">
              <WhatsAppIcon className="text-[18px]" />
              <span>WhatsApp us</span>
            </a>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-[#0F1B33] shadow-sm transition-colors hover:border-stone-300 lg:hidden"
            >
              <Icon name={menuOpen ? "close" : "menu"} className="text-[22px]" />
            </button>
          </div>
        </div>
        {/* mobile menu */}
        <div
          inert={!menuOpen}
          className={`grid bg-[#FBF9F6]/95 transition-[grid-template-rows,opacity] duration-300 lg:hidden ${
            menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
          <nav
            className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-stone-200/80 px-5 pb-6 pt-3"
            aria-label="Mobile"
          >
            {NAV.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between border-b border-stone-200/60 py-3.5 text-[15px] transition-colors ${
                  active === l.href ? "font-bold text-[#0F1B33]" : "font-medium text-[#45506A]"
                }`}
              >
                <span>{l.label}</span>
                <Icon name="arrow-right" className="text-[18px] text-stone-400" />
              </a>
            ))}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#1FAF54] px-6 py-3 text-[14px] font-semibold text-white sm:hidden"
            >
              <WhatsAppIcon className="text-[18px]" />
              <span>WhatsApp us</span>
            </a>
          </nav>
          </div>
        </div>
      </header>
    </>
  );
}
