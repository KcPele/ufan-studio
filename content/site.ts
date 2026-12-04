// Studio-wide facts used in the header, footer, metadata and contact page.

export const site = {
  name: "Ufan Studio",
  shortName: "UFAN",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ufanstudio.com",
  tagline: "Stories, characters and ideas, brought to life through art.",
  description:
    "Abuja-based creative studio producing comics, illustration, character design, animation and storyboards for creators, publishers, organisations and studios worldwide.",
  email: "studio@ufanstudio.com",
  instagram: {
    handle: "@ufan_inc",
    url: "https://www.instagram.com/ufan_inc",
  },
  cacNumber: "2835626",
  address: {
    city: "Abuja",
    region: "FCT",
    country: "Nigeria",
  },
  founded: 2019,
} as const;

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const formattedAddress = [`${site.address.city}, ${site.address.region}`, site.address.country].join(", ");
