const hero = { url: "/images/hero.jpg" };
const h1 = { url: "/images/h1.jpg" };
const h2 = { url: "/images/h2.jpg" };
const h3 = { url: "/images/h3.jpg" };
const h4 = { url: "/images/h4.jpg" };
const c1 = { url: "/images/c1.jpg" };
const c2 = { url: "/images/c2.jpg" };
const c3 = { url: "/images/c3.jpg" };
const c4 = { url: "/images/c4.jpg" };
const logoWordmarkAsset = { url: "/images/logo-wordmark.png" };
const logoFullAsset = { url: "/images/logo-full.png" };

export const heroImage = hero.url;
export const logoWordmark = logoWordmarkAsset.url;
export const logoFull = logoFullAsset.url;
// Business WhatsApp (country code + number).
export const WHATSAPP_NUMBER = "919739466559";

export type Category = { id: string; name: string; image: string; group: string };
export const categories: Category[] = [
  { id: "welcome", name: "Employee Welcome Kits", image: c1.url, group: "Corporate Gifts" },
  { id: "corporate", name: "Corporate Hampers", image: h1.url, group: "Hampers" },
  { id: "client", name: "Client Appreciation", image: h2.url, group: "Corporate Gifts" },
  { id: "festive", name: "Festive Gifting", image: h4.url, group: "Festive Gifts" },
  { id: "executive", name: "Executive Gifts", image: h2.url, group: "Corporate Gifts" },
  { id: "awards", name: "Awards & Recognition", image: c2.url, group: "Corporate Gifts" },
  { id: "merch", name: "Custom Merchandise", image: c3.url, group: "Custom Gifts" },
  { id: "luxury", name: "Luxury Gift Boxes", image: c4.url, group: "Hampers" },
];

export type Hamper = {
  id: string; name: string; description: string; price: string; image: string;
  tags: string[]; badge?: string;
};
export const hampers: Hamper[] = [
  { id: "signature", name: "Signature Luxury Hamper", description: "Artisan chocolates, premium dry fruits & a scented candle.", price: "₹2,499 – ₹4,999", image: h1.url, tags: ["Hampers", "Corporate Gifts"], badge: "Bestseller" },
  { id: "executive", name: "Executive Corporate Box", description: "Leather notebook, metal pen, steel bottle & mug.", price: "₹1,799 – ₹3,499", image: h2.url, tags: ["Corporate Gifts", "Custom Gifts"] },
  { id: "wellness", name: "Premium Wellness Hamper", description: "Herbal teas, raw honey, aroma candle & glass bottle.", price: "₹1,499 – ₹2,999", image: h3.url, tags: ["Hampers", "Custom Gifts"], badge: "Eco" },
  { id: "festive", name: "Festive Celebration Hamper", description: "Brass diyas, mithai & dry fruits in a gold box.", price: "₹1,299 – ₹3,999", image: h4.url, tags: ["Festive Gifts", "Hampers"] },
];
export const deliveryPhotos = [c4.url, h4.url, c1.url];
