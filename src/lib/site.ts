export const siteConfig = {
  name: "GOD Skincare & Pharmacy",
  shortName: "GOD",
  legalName: "GOD Skincare and Pharmacy",
  tagline: "A higher standard of skin & self-care.",
  description:
    "GOD Skincare & Pharmacy is the first dedicated skincare pharmacy in Madhesh Pradesh — pharmacist-led guidance, 100% authentic skincare from Minimalist, The Derma Co., Cetaphil, Pilgrim and Fix Derma, with branches in Janakpur, Bardibas and Kathmandu.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  email: "hello@godskincare.com.np",
  phoneDisplay: "+977 980-000-0001",
  phoneHref: "tel:+9779800000001",
  addressLocality: "Janakpur",
  addressRegion: "Madhesh Province",
  addressCountry: "NP",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "TikTok", href: "https://www.tiktok.com/" },
  ],
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Brands", href: "/brands" },
  { label: "Branches", href: "/branches" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
] as const;

export const trustPoints = [
  "100% authentic products",
  "Pharmacist-led guidance",
  "Three branches across Nepal",
] as const;
