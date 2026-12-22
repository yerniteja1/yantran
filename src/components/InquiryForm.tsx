"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { CATEGORIES } from "@/lib/content";
import { CONTACT_EMAIL } from "@/lib/site";

const PROJECT_TYPES = [
  ...CATEGORIES.map((c) => c.label),
  "Factory / Manufacturing",
  "Other business",
];

const inputCls =
  "w-full rounded-lg border border-stone-200 bg-white px-4 py-3 text-[15px] text-[#0F1B33] placeholder:text-stone-400 outline-none transition-colors focus:border-[#0F1B33]";
const labelCls =
  "mb-1.5 block text-[12px] font-semibold uppercase tracking-wider text-stone-600";

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={copyEmail}
      className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-stone-100 px-6 py-3 text-[12px] font-semibold text-[#0F1B33] transition-all duration-300 hover:-translate-y-0.5 hover:bg-stone-200 active:translate-y-0 active:scale-[0.98]"
    >
      <Icon name="copy" className="text-[16px]" />
      <span>{copied ? "Copied to Clipboard!" : "Copy Email Address"}</span>
    </button>
  );
}

export default function InquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<null | "direct" | "email-app">(null);

  const openEmailApp = () => {
    const subject = encodeURIComponent(`Enquiry from ${name.trim()} — ${type}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nPhone: ${phone.trim()}\nEmail: ${email.trim() || "not given"}\nProject type: ${type}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) errs.name = "Please tell us your name.";
    // 10 digits, or up to 15 with a country code; spaces, dashes and brackets are fine.
    if (!/^\+?[\d\s()-]+$/.test(phone.trim()) || !/^\d{10,15}$/.test(phone.replace(/\D/g, "")))
      errs.phone = "Please enter a phone number we can call, with at least 10 digits.";
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      errs.email = "This email doesn't look right. Fix it or leave it blank.";
    if (message.trim().length < 10)
      errs.message = "A sentence or two about your project helps us prepare.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    // Try delivering directly to the Yantran inbox first (no backend needed).
    setSending(true);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          ...(email.trim() && { email: email.trim() }),
          "project type": type,
          message: message.trim(),
          _subject: `Enquiry from ${name.trim()} — ${type}`,
          _template: "table",
        }),
      });
      // FormSubmit can answer 200 with success "false", e.g. before the inbox is activated.
      const result = await res.json();
      if (!res.ok || String(result.success) !== "true") throw new Error("delivery failed");
      setSent("direct");
    } catch {
      // No network / blocked request: fall back to the visitor's email app
      // so the inquiry is never silently lost.
      openEmailApp();
      setSent("email-app");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="mb-6 w-full max-w-2xl rounded-2xl border border-emerald-700/25 bg-emerald-50/60 p-8 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200 bg-white text-emerald-800">
          <Icon name="check-circle" className="text-2xl" />
        </div>
        <h3 className="font-display mb-1 text-[20px] font-semibold text-[#0F1B33]">
          {sent === "direct" ? "Inquiry sent — thank you" : "Your email app should now be open"}
        </h3>
        <p className="mx-auto mb-4 max-w-md text-[14px] text-[#45506A]">
          {sent === "direct" ? (
            <>
              We&apos;ll call or message <span className="font-medium text-[#0F1B33]">{phone.trim()}</span> within
              a day. Prefer to write directly? Use{" "}
              <span className="font-medium text-[#0F1B33]">{CONTACT_EMAIL}</span>.
            </>
          ) : (
            <>
              We pre-filled everything — just hit send. Prefer to write directly?
              Use <span className="font-medium text-[#0F1B33]">{CONTACT_EMAIL}</span>.
            </>
          )}
        </p>
        <button
          onClick={() => setSent(null)}
          className="text-[13px] font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-900"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="grid w-full grid-cols-1 gap-4 p-2 text-left sm:grid-cols-2"
    >
      <div>
        <label htmlFor="inq-name" className={labelCls}>
          Your name
        </label>
        <input
          id="inq-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          autoComplete="name"
          className={inputCls}
        />
        {errors.name && <p className="mt-1 text-[13px] text-red-700">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="inq-phone" className={labelCls}>
          Phone or WhatsApp
        </label>
        <input
          id="inq-phone"
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 98765 43210"
          autoComplete="tel"
          className={inputCls}
        />
        {errors.phone && <p className="mt-1 text-[13px] text-red-700">{errors.phone}</p>}
      </div>
      <div>
        <label htmlFor="inq-email" className={labelCls}>
          Email (optional)
        </label>
        <input
          id="inq-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          className={inputCls}
        />
        {errors.email && <p className="mt-1 text-[13px] text-red-700">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="inq-type" className={labelCls}>
          Business type
        </label>
        <select id="inq-type" value={type} onChange={(e) => setType(e.target.value)} className={inputCls}>
          {PROJECT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="inq-message" className={labelCls}>
          About your business
        </label>
        <textarea
          id="inq-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Business name, area, and what you need help with"
          rows={4}
          className={`${inputCls} resize-y`}
        />
        {errors.message && <p className="mt-1 text-[13px] text-red-700">{errors.message}</p>}
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F1B33] px-8 py-3.5 text-[14px] font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-stone-800 active:translate-y-0 disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0 sm:w-auto"
        >
          <span>{sending ? "Sending…" : "Send Inquiry"}</span>
          <Icon name="arrow-up-right" className="text-[18px]" />
        </button>
      </div>
    </form>
  );
}
