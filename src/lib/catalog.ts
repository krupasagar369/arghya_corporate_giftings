const hero = { url: "/images/Hero%20banner.jpeg" };
const h1 = { url: "/images/luxury%20Gift%20box.jpeg" };
const h2 = { url: "/images/corporate%20Hampers.jpeg" };
const h3 = { url: "/images/client%20Apperection.jpeg" };
const h4 = { url: "/images/Festive%20Gifts.jpeg" };
const c1 = { url: "/images/Employee%20Welcome%20kit.jpeg" };
const c2 = { url: "/images/Awards%20%26%20Recogition.jpeg" };
const c3 = { url: "/images/custom%20me.jpeg" };
const c4 = { url: "/images/luxury%20Gift%20box.jpeg" };
const logoWordmarkAsset = { url: "/images/arghya text logo.png" };
const logoFullAsset = { url: "/images/ARGHYA-Logo.png" };

export const heroImage = hero.url;
export const logoWordmark = logoWordmarkAsset.url;
export const logoFull = logoFullAsset.url;
// Business WhatsApp (country code + number).
export const WHATSAPP_NUMBER = "919739466559";
export const BUSINESS_EMAIL = "arghya.co.byindia@gmail.com";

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
export const deliveryPhotos = [
  "/images/Corporate%20Thanksgiving%20Gifts.jpg",
  "/images/customised%20gifts.jpg",
  "/images/well-crafted%20gift.jpg",
];
