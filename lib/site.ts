export const site = {
  name: "Bela Face Painting & Balloon Twisting",
  shortName: "Bela",
  tagline: "Bringing Smiles to Every Party in Vancouver!",
  brandUrl: "https://belabeautyco.com",
  blogUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://blog.belabeautyco.com",
  phone: "604-537-3640",
  phoneHref: "tel:+16045373640",
  email: "beautyco.bela@gmail.com",
  whatsapp: "https://wa.me/16045373640",
  city: "Surrey, BC",
  serviceArea:
    "Vancouver, Surrey, Delta, Langley, Burnaby, Coquitlam, North Vancouver & the Lower Mainland",
  socials: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
  },
  ogImage: "/og-default.png",
  logoText: "Bela Face Painting",
};

export function absoluteUrl(path = "/"): string {
  const base = site.blogUrl.replace(/\/+$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}
