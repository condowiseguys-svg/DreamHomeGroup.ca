import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { founder, site } from "@/lib/site";

// Inter, served from this site (no request to Google Fonts).
const inter = localFont({ src: "./fonts/InterVariable.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Depreciation Reports & Appraisals in BC | DreamHomeGroup.ca",
    template: "%s | DreamHomeGroup.ca",
  },
  description:
    "Depreciation reports for BC strata corporations, replacement cost (insurance) appraisals and market value appraisals, from Kelowna appraiser and reserve planner Brian Hill, B.Comm., DAR, DRP, CRP.",
  openGraph: {
    siteName: site.fullName,
    images: ["/logo.png"],
    locale: "en_CA",
    type: "website",
  },
};

/** Tells Google who the business is (name, phone, address, area served). */
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.fullName,
  url: site.url,
  logo: `${site.url}/logo.png`,
  image: `${site.url}/logo.png`,
  telephone: "+1-250-860-4400",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.mailingAddress.street,
    addressLocality: site.mailingAddress.city,
    addressRegion: site.mailingAddress.region,
    postalCode: site.mailingAddress.postalCode,
    addressCountry: "CA",
  },
  areaServed: { "@type": "State", name: "British Columbia" },
  foundingDate: String(site.since),
  founder: { "@type": "Person", name: founder.name, jobTitle: "Appraiser and reserve planner" },
  knowsAbout: ["Depreciation reports", "Reserve fund studies", "Replacement cost appraisals", "Residential appraisals", "Strata corporations"],
  sameAs: ["https://condowiseguys.com"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body className={`${inter.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
