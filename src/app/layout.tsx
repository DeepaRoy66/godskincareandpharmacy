import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { CartProvider } from "@/components/cart/cart-provider";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { siteConfig } from "@/lib/site";
import { branchService } from "@/server/container";
import "./globals.css";

export const dynamic = "force-dynamic";

const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "GOD Skincare & Pharmacy | Pharmacist-led skincare in Nepal",
    template: "%s · GOD Skincare & Pharmacy",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "GOD Skincare and Pharmacy",
    "skincare pharmacy Nepal",
    "skincare pharmacy Janakpur",
    "skincare pharmacy Bardibas",
    "skincare pharmacy Kathmandu",
    "Minimalist Nepal",
    "The Derma Co Nepal",
    "Cetaphil Nepal",
    "Pilgrim skincare Nepal",
    "Fix Derma Nepal",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_NP",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "GOD Skincare & Pharmacy | A higher standard of skin & self-care",
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero-skincare.webp",
        width: 1400,
        height: 1750,
        alt: "Botanical skincare products arranged on green linen in warm window light",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GOD Skincare & Pharmacy",
    description: siteConfig.description,
    images: ["/images/hero-skincare.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b2a21",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const allBranches = branchService.list();
  const branches = branchService.options();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        email: siteConfig.email,
        telephone: siteConfig.phoneDisplay,
        description: siteConfig.description,
        sameAs: siteConfig.socials.map((social) => social.href),
      },
      ...allBranches.map((branch) => ({
        "@type": "Pharmacy",
        "@id": `${siteConfig.url}/branches#${branch.slug}`,
        name: branch.name,
        parentOrganization: { "@id": `${siteConfig.url}/#organization` },
        image: `${siteConfig.url}${branch.image}`,
        telephone: branch.phone,
        email: branch.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: branch.address,
          addressLocality: branch.city,
          addressRegion: branch.province,
          addressCountry: siteConfig.addressCountry,
        },
        openingHours: ["Su-Fr 08:00-20:30", "Sa 09:00-18:00"],
        url: `${siteConfig.url}/branches`,
      })),
    ],
  };

  return (
    <html lang="en" className={`${instrument.variable} ${manrope.variable}`}>
      <body className="min-h-dvh bg-paper font-sans text-ink antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <CartProvider branches={branches}>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </CartProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
