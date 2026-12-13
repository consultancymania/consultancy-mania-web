/**
 * Site-wide settings. Change contact details and links here once,
 * and they update on every page.
 *
 * TODO before launch: replace every placeholder below with real details.
 */
export const site = {
  name: "Consultancy Mania",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://consultancymania.com",
  description:
    "Study abroad consultancy for Pakistani students. Admissions, scholarships and visa support for Germany, Europe and Indonesia, fully online.",

  // Contact (placeholders from the design)
  phoneDisplay: "+92 21 0000 0000",
  whatsappNumber: "922100000000", // digits only, used in wa.me links
  email: "hello@consultancymania.com",
  city: "Karachi",

  get whatsappUrl() {
    return `https://wa.me/${this.whatsappNumber}`;
  },

  // Social links (fill in real profile URLs)
  instagramUrl: "https://instagram.com/",
  facebookUrl: "https://facebook.com/",
  tiktokUrl: "https://tiktok.com/",
  youtubeUrl: "https://youtube.com/",

  hours: [
    { days: "Monday – Friday", time: "11:00 – 19:00" },
    { days: "Saturday", time: "11:00 – 16:00" },
    { days: "Sunday", time: "Closed" },
  ],
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/study-in-germany", label: "Study in Germany" },
  { href: "/scholarships", label: "Scholarships", badge: "NEW" },
  { href: "/about", label: "About us" },
];
