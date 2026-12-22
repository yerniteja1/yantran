// Single source of truth for site-wide constants.
// SITE_URL powers canonical URLs, sitemap, and social share (OG/Twitter) tags.
export const SITE_URL = "https://yantran.online";
export const SITE_NAME = "Yantran";
export const PORTFOLIO_URL = "https://teja.yerni.online";
export const SITE_DESCRIPTOR = "Websites for Local Businesses";
export const SITE_CITY = "Visakhapatnam";
export const SITE_TAGLINE = "BUILD. LEARN. RISE.";
export const SITE_DESCRIPTION =
  "Yantran builds websites for local businesses in Visakhapatnam: restaurants, schools, clinics, gyms, salons, hotels and more, with WhatsApp booking, Google Maps and easy updates. We also build simple daily-tracking systems for factories.";

export const CONTACT_EMAIL = "yantran.online@gmail.com";
/**
 * Inbox the enquiry form delivers to through FormSubmit. FormSubmit needs a new
 * address to be activated first, so switch this only after activating it.
 */
export const INQUIRY_EMAIL = "yerniteja1@gmail.com";
/** Every number listed in the footer. */
export const CONTACT_PHONES = [
  { display: "+91 77990 03351", href: "tel:+917799003351" },
  { display: "+91 79811 54679", href: "tel:+917981154679" },
];
/** The number behind the main "Call" button. */
export const CONTACT_PHONE_DISPLAY = "+91 79811 54679";
export const CONTACT_PHONE_HREF = "tel:+917981154679";
/** WhatsApp number in international format, digits only. */
export const WHATSAPP_NUMBER = "917981154679";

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
