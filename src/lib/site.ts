// Single source of truth for site-wide constants.
// SITE_URL powers canonical URLs, sitemap, and social share (OG/Twitter) tags.
export const SITE_URL = "https://yantran.online";
export const SITE_NAME = "Yantran";
export const PORTFOLIO_URL = "https://teja.yerni.online";
export const SITE_DESCRIPTOR = "Websites for Local Businesses";
export const SITE_CITY = "Visakhapatnam";
export const SITE_TAGLINE = "BUILD. LEARN. AUTOMATE.";
export const SITE_DESCRIPTION =
  "Yantran builds websites for local businesses in Visakhapatnam: restaurants, schools, clinics, gyms, salons, hotels and more, with WhatsApp booking, Google Maps and easy updates. We also build simple daily-tracking systems for factories.";

export const CONTACT_EMAIL = "yantran.online@gmail.com";
export const CONTACT_PHONE_DISPLAY = "+91 77990 03351";
export const CONTACT_PHONE_HREF = "tel:+917799003351";
/** WhatsApp number in international format, digits only. */
export const WHATSAPP_NUMBER = "917799003351";

/** A wa.me link that opens WhatsApp with the message already typed. */
export function whatsappLink(text = "Hi Yantran, I'd like a website for my business.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const NAV = [
  { label: "Demos", href: "#demos" },
  { label: "What you get", href: "#features" },
  { label: "Factories", href: "#factories" },
  { label: "Packages", href: "#packages" },
  { label: "How it works", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];
