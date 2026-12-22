import type { Metadata, Viewport } from "next";
import { Syne, Space_Grotesk } from "next/font/google";
import {
  CONTACT_EMAIL,
  CONTACT_PHONES,
  SITE_CITY,
  SITE_DESCRIPTION,
  SITE_DESCRIPTOR,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FBF9F6",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Websites for Local Businesses in ${SITE_CITY}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Yantran",
    "website design Visakhapatnam",
    "web developer Vizag",
    "website for restaurant",
    "school website",
    "clinic website",
    "small business website India",
    "WhatsApp booking website",
    "Gajuwaka",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    url: "/",
    siteName: `${SITE_NAME} — ${SITE_DESCRIPTOR}`,
    title: `${SITE_NAME} — ${SITE_DESCRIPTOR}`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: `${SITE_NAME} logo`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${SITE_NAME} — ${SITE_DESCRIPTOR}`,
    description: SITE_DESCRIPTION,
    images: ["/android-chrome-512x512.png"],
  },
};

// Structured data: helps search engines show rich results (logo, contact, area).
const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  url: SITE_URL,
  slogan: SITE_TAGLINE,
  description: SITE_DESCRIPTION,
  logo: `${SITE_URL}/android-chrome-512x512.png`,
  image: `${SITE_URL}/android-chrome-512x512.png`,
  email: CONTACT_EMAIL,
  telephone: CONTACT_PHONES.map((p) => p.display),
  priceRange: "₹15,000+",
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE_CITY,
    addressRegion: "Andhra Pradesh",
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: SITE_CITY },
  founder: [
    { "@type": "Person", name: "Yerni Teja" },
    { "@type": "Person", name: "Naveen" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`h-full ${syne.variable} ${grotesk.variable}`}>
      <head>
                <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }}
        />
      </head>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
