import { SITE_CONTACT, SOCIAL_CHANNELS } from "@/data";
import {
  ALL_MENU_ITEMS,
  RESTAURANT_CONFIG,
} from "@/features/public/data/menu-data";
import { DigitalMenuPage } from "@/features/public/pages/home-page";

const RESTAURANT_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: RESTAURANT_CONFIG.name,
  alternateName: ["Los 7 Machos y una Concha", "7 Machos Fast Food"],
  description:
    "Restaurante con carta dual: cevichería y barra marina fresca durante el día, y hamburguesas smash, alitas y comida rápida por la tarde y noche.",
  servesCuisine: ["Peruana", "Cevichería", "Mariscos", "Fast Food", "Burgers"],
  priceRange: "S/ 10 - S/ 75",
  telephone: SITE_CONTACT.whatsapp.displayNumber,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_CONTACT.address,
    addressCountry: "PE",
  },
  sameAs: SOCIAL_CHANNELS.map((channel) => channel.url),
  hasMenu: {
    "@type": "Menu",
    name: "Carta Digital Día & Noche",
    hasMenuItem: ALL_MENU_ITEMS.slice(0, 12).map((item) => ({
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
