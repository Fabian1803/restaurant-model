import {
  ALL_MENU_ITEMS,
  SITE_CONFIG,
  SITE_CONTACT,
  SOCIAL_CHANNELS,
  STORE_ORDER,
  STORES_DATA,
} from "@/data";
import { DigitalMenuPage } from "@/features/public/pages/home-page";

const RESTAURANT_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: SITE_CONFIG.groupName,
  alternateName: STORE_ORDER.map((id) => STORES_DATA[id].brandName),
  description: SITE_CONFIG.seo.description,
  servesCuisine: [
    "Peruana",
    "Cevichería",
    "Mariscos",
    "Burgers",
    "Pollo a la Brasa",
  ],
  priceRange: "S/ 10 - S/ 95",
  telephone: SITE_CONTACT.whatsapp.displayNumber,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_CONTACT.address,
    addressCountry: "PE",
  },
  sameAs: SOCIAL_CHANNELS.map((channel) => channel.url),
  hasMenu: {
    "@type": "Menu",
    name: "Carta Digital Multi-Rubro",
    hasMenuItem: ALL_MENU_ITEMS.slice(0, 15).map((item) => ({
      "@type": "MenuItem",
      name: item.name,
      description: item.description,
      offers: {
        "@type": "Offer",
        price: item.price.toFixed(2),
        priceCurrency: "PEN",
      },
    })),
  },
};

export default function PublicHomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(RESTAURANT_JSON_LD),
        }}
      />
      <DigitalMenuPage />
    </>
  );
}
