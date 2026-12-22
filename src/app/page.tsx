import Image from "next/image";
import BusinessDemos from "@/components/BusinessDemos";
import HeroPreview from "@/components/HeroPreview";
import Icon, { type IconName } from "@/components/Icon";
import InquiryForm from "@/components/InquiryForm";
import MotionToggle from "@/components/MotionToggle";
import SiteHeader from "@/components/SiteHeader";
import { WhatsAppButton, WhatsAppFab } from "@/components/WhatsApp";
import { Reveal } from "@/components/Reveal";
import { DEMOS, FACTORY_PROBLEMS, FAQ, FEATURES, MAINTENANCE, PACKAGES, STEPS } from "@/lib/content";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  CONTACT_PHONES,
  PORTFOLIO_URL,
  SITE_CITY,
  SITE_TAGLINE,
} from "@/lib/site";

const eyebrow = "text-[12px] font-semibold uppercase tracking-widest text-[#0564bd]";
const h2 = "font-display mt-2 text-[30px] font-bold leading-[38px] tracking-tight md:text-[44px] md:leading-[52px]";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#FBF9F6] text-[15px] leading-6 text-[#0F1B33] antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#0F1B33] focus:px-5 focus:py-2.5 focus:text-[14px] focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <SiteHeader />
      <MotionToggle />
      <WhatsAppFab />

      <main id="main" className="relative z-10 w-full pt-20">
        {/* HERO */}
        <section className="hero-dark relative overflow-hidden bg-[#0B1426] text-white">
          <div className="hero-grid pointer-events-none absolute inset-0" />
          <div className="animate-glow pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[#0564bd]/30 blur-[120px]" />
          <div className="animate-glow pointer-events-none absolute -right-20 bottom-0 h-[360px] w-[360px] rounded-full bg-[#12cdf7]/20 blur-[120px]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 md:px-14 md:pt-20 lg:grid-cols-[1.05fr_1fr]">
            <div className="text-center lg:text-left">
              <p style={{ animationDelay: "0.05s" }} className="hero-in mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-white/80">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#12cdf7]" />
                <span className="sm:hidden">Websites for {SITE_CITY} businesses</span>
                <span className="hidden sm:inline">Websites for local businesses in {SITE_CITY}</span>
              </p>
              <h1 style={{ animationDelay: "0.15s" }} className="hero-in font-display text-[40px] font-bold leading-[46px] tracking-tight md:text-[60px] md:leading-[66px]">
                Your business,{" "}
                <span className="bg-gradient-to-r from-[#12cdf7] to-[#3b8cff] bg-clip-text text-transparent">online in a week.</span>
              </h1>
              <p style={{ animationDelay: "0.25s" }} className="hero-in mx-auto mt-6 max-w-xl text-[18px] leading-8 text-white/75 lg:mx-0">
                A fast website with WhatsApp bookings, Google Maps and prices you can update. Pick your business below and try a working demo first.
              </p>
              <div style={{ animationDelay: "0.35s" }} className="hero-in mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <a href="#demos" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-[15px] font-semibold text-[#0F1B33] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-stone-100">
                  <span>See demos for your business</span>
                  <Icon name="arrow-down" className="text-[18px]" />
                </a>
                <WhatsAppButton />
              </div>
              <ul style={{ animationDelay: "0.45s" }} className="hero-in mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px] text-white/70 lg:justify-start">
                {["Websites from ₹15,000", `${DEMOS.length} live demos`, "Reply within a day"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Icon name="check-circle" className="text-[16px] text-[#12cdf7]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ animationDelay: "0.3s" }} className="hero-in">
              <HeroPreview />
            </div>
          </div>
        </section>

        <BusinessDemos />

        {/* WHAT YOU GET */}
        <section id="features" className="scroll-mt-24 border-y border-stone-200/80 bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-14">
            <Reveal className="mb-12 max-w-2xl">
              <span className={eyebrow}>What you get</span>
              <h2 className={h2}>A website that brings you customers.</h2>
              <p className="mt-3 text-[16px] leading-7 text-[#45506A]">Not just a page with your name on it. Every site we build is set up to turn visitors into calls, bookings and orders.</p>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.map((f, i) => (
                <Reveal key={f.title} delay={i * 0.08} className="sd-deal">
                  <div className="h-full rounded-2xl border border-stone-200/80 bg-[#FBF9F6] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0564bd]/40 hover:shadow-lg">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#12cdf7] to-[#0564bd] text-white shadow-md">
                      <Icon name={f.icon as IconName} className="text-[24px]" />
                    </div>
                    <h3 className="font-display text-[19px] font-bold">{f.title}</h3>
                    <p className="mt-2 text-[14px] leading-6 text-[#45506A]">{f.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FACTORIES */}
        <section id="factories" className="scroll-mt-24 border-b border-stone-200/80 bg-[#FBF9F6] py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-14 lg:grid-cols-[1fr_1.35fr] lg:items-center">
            <Reveal>
              <span className={eyebrow}>For factories</span>
              <h2 className={h2}>See your factory&rsquo;s day on your phone.</h2>
              <p className="mt-3 text-[16px] leading-7 text-[#45506A]">
                Keep Tally and your registers. We replace one daily headache with a simple phone screen your staff can fill in, and send you a report every evening.
              </p>
              <p className="mt-3 text-[16px] leading-7 text-[#45506A]">
                We start with a 30-day pilot in one department. We visit first, see how you work, and quote before anything begins.
              </p>
              <div className="mt-7">
                <WhatsAppButton
                  text="Hi Yantran, I run a factory and would like to talk about tracking our daily work."
                  label="Ask for a factory visit"
                />
              </div>
            </Reveal>
            <div>
              <p className="mb-4 text-[14px] font-semibold text-[#45506A]">Which of these do you ask most often?</p>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {FACTORY_PROBLEMS.map((p) => (
                  <li key={p.question} className="rounded-2xl border border-stone-200/80 bg-white p-6">
                    <Icon name={p.icon as IconName} className="text-[24px] text-[#0564bd]" />
                    <h3 className="font-display mt-4 text-[18px] font-bold leading-6">{p.question}</h3>
                    <p className="mt-2 text-[14px] leading-6 text-[#45506A]">{p.answer}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* PACKAGES */}
        <section id="packages" className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-20 md:px-14">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className={eyebrow}>Packages</span>
            <h2 className={h2}>Clear prices. No surprises.</h2>
            <p className="mt-3 text-[16px] leading-7 text-[#45506A]">One-time price for a website. The final quote depends on pages and features, and you get it before we start.</p>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PACKAGES.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08} className={p.featured ? "sd-forward" : "sd-deal"}>
                <div
                  className={`relative flex h-full flex-col rounded-3xl p-8 ${
                    p.featured
                      ? "bg-[#0B1426] text-white shadow-[0_24px_60px_rgba(11,20,38,0.35)] ring-2 ring-[#12cdf7]/60"
                      : "border border-stone-200/90 bg-white shadow-[0_6px_24px_rgba(15,27,51,0.05)]"
                  }`}
                >
                  {p.featured && (
                    <span className="absolute -top-3 left-8 rounded-full bg-gradient-to-r from-[#12cdf7] to-[#0564bd] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      Most chosen
                    </span>
                  )}
                  <h3 className="font-display text-[22px] font-bold">{p.name}</h3>
                  <p className={`mt-1 min-h-[48px] text-[14px] ${p.featured ? "text-white/70" : "text-[#45506A]"}`}>{p.blurb}</p>
                  <p className="mt-6 flex items-baseline gap-1.5">
                    <span className={`text-[14px] ${p.featured ? "text-white/60" : "text-stone-500"}`}>from</span>
                    <span className="font-display text-[40px] font-bold leading-none">₹{p.from}</span>
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {p.items.map((it) => (
                      <li key={it} className="flex items-start gap-2.5 text-[14px]">
                        <Icon name="check-circle" className={`mt-0.5 text-[17px] ${p.featured ? "text-[#12cdf7]" : "text-[#0564bd]"}`} />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <WhatsAppButton
                      text={`Hi Yantran, I'm interested in the ${p.name} package for my business.`}
                      label={`Ask about ${p.name}`}
                      className="w-full"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6">
            <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-stone-200/90 bg-white px-8 py-6 text-center md:flex-row md:text-left">
              <div>
                <h3 className="font-display text-[18px] font-bold">
                  Maintenance <span className="text-[15px] font-semibold text-stone-500">from ₹{MAINTENANCE.from} / month</span>
                </h3>
                <p className="mt-1 text-[14px] text-[#45506A]">We keep it running and up to date, so you don&rsquo;t have to think about it.</p>
              </div>
              <ul className="flex flex-wrap justify-center gap-2">
                {MAINTENANCE.items.map((it) => (
                  <li key={it} className="rounded-full bg-stone-100 px-3 py-1 text-[12px] font-medium text-stone-700">{it}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        {/* HOW IT WORKS */}
        <section id="process" className="scroll-mt-24 bg-[#0B1426] py-20 text-white">
          <div className="mx-auto max-w-7xl px-5 md:px-14">
            <Reveal className="mb-12 max-w-2xl">
              <span className="text-[12px] font-semibold uppercase tracking-widest text-[#12cdf7]">How it works</span>
              <h2 className={h2}>From a WhatsApp message to a live website.</h2>
            </Reveal>
            <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
              <Reveal variant="line" className="sd-line process-line absolute left-0 right-0 top-[27px] hidden h-0.5 md:block" />
              {STEPS.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.15}>
                  <div className="relative">
                    <span className="sd-pop relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#12cdf7] to-[#0564bd] font-display text-[22px] font-bold shadow-[0_0_0_6px_#0B1426]">
                      {i + 1}
                    </span>
                    <p className="mt-5 text-[12px] font-semibold uppercase tracking-widest text-[#12cdf7]">{s.day}</p>
                    <h3 className="font-display mt-1 text-[22px] font-bold">{s.title}</h3>
                    <p className="mt-2 max-w-sm text-[15px] leading-7 text-white/70">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mx-auto w-full max-w-5xl scroll-mt-24 px-5 py-20 md:px-14">
          <Reveal variant="depth">
            <div className="flex flex-col items-center gap-8 rounded-3xl border border-stone-200/90 bg-white p-8 text-center shadow-[0_8px_32px_rgba(15,27,51,0.05)] md:flex-row md:p-12 md:text-left">
              <Image src="/logo.svg" alt="Yantran logo" width={160} height={160} className="h-32 w-32 shrink-0 md:h-40 md:w-40" />
              <div>
                <span className={eyebrow}>About us</span>
                <h2 className="font-display mt-2 text-[28px] font-bold leading-9">Two like-minded people, building new ideas together.</h2>
                <p className="mt-3 text-[16px] leading-7 text-[#45506A]">
                  We&rsquo;re Yerni Teja and Naveen from {SITE_CITY}. We started Yantran to turn innovative ideas into simple, useful tools for local businesses and factories. We build everything ourselves, so you always talk directly to the people doing the work.
                </p>
                <a href={PORTFOLIO_URL} className="group mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-[#0564bd]">
                  <span>See Yerni Teja&rsquo;s portfolio</span>
                  <Icon name="arrow-up-right" className="text-[18px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto w-full max-w-3xl scroll-mt-24 px-5 pb-20 md:px-14">
          <Reveal className="mb-8 text-center">
            <span className={eyebrow}>FAQ</span>
            <h2 className={h2}>Questions owners ask us.</h2>
          </Reveal>
          <div className="divide-y divide-stone-200 rounded-2xl border border-stone-200/90 bg-white">
            {FAQ.map((f) => (
              <details key={f.q} className="faq group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold">
                  {f.q}
                  <Icon name="arrow-down" className="shrink-0 text-[18px] text-stone-400 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-[15px] leading-7 text-[#45506A]">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 pb-20 md:px-14">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1426] via-[#0F1B33] to-[#0a3a73] p-8 text-center text-white md:p-16">
              <div className="animate-glow pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#12cdf7]/20 blur-3xl" />
              <h2 className="font-display relative mx-auto max-w-2xl text-[32px] font-bold leading-[40px] md:text-[48px] md:leading-[56px]">
                Ready to put your business online?
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-[18px] leading-8 text-white/75">
                Send us a message with your business name. We&rsquo;ll reply within a day with a demo and a price.
              </p>
              <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <WhatsAppButton className="px-9 py-4 text-[16px]" />
                <a href={CONTACT_PHONE_HREF} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-[15px] font-semibold transition-colors hover:bg-white/10">
                  Call {CONTACT_PHONE_DISPLAY}
                </a>
              </div>
              <details className="relative mx-auto mt-10 max-w-2xl rounded-2xl bg-white p-2 text-left text-[#0F1B33]">
                <summary className="cursor-pointer list-none px-4 py-3 text-center text-[14px] font-semibold text-[#45506A] hover:text-[#0F1B33]">
                  Prefer a callback? Fill in a short form
                </summary>
                <div className="px-2 pb-2 pt-4">
                  <InquiryForm />
                </div>
              </details>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="relative z-10 w-full border-t border-stone-200/90 bg-white py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 text-center md:flex-row md:px-14 md:text-left">
          <div className="flex items-center gap-3">
            <Image src="/logo.svg" alt="" width={56} height={56} className="h-14 w-14 shrink-0" />
            <div className="flex flex-col gap-0.5">
              <span className="font-display text-[20px] font-bold">Yantran</span>
              <span className="text-[12px] text-stone-500">Websites and factory systems · {SITE_CITY}</span>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-stone-400">{SITE_TAGLINE}</span>
            </div>
          </div>
          <div className="flex flex-col items-center gap-1 text-[13px] text-[#45506A] md:items-end">
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#0F1B33] hover:underline">{CONTACT_EMAIL}</a>
            {CONTACT_PHONES.map((p) => (
              <a key={p.href} href={p.href} className="hover:text-[#0F1B33] hover:underline">{p.display}</a>
            ))}
            <span className="mt-2 text-stone-500">© 2026 Yantran</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
