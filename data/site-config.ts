import type {
  DeliveryAppChannel,
  SiteConfig,
  SiteContactConfig,
  SocialChannel,
} from "@/types";

/**
 * Fuente única de verdad global del sitio:
 * - Marca general y aviso de demostración del footer
 * - Datos de SEO y Open Graph
 * - WhatsApp, dirección, redes sociales y apps de delivery
 */
export const SITE_CONFIG: SiteConfig = {
  groupName: "Carta Digital Multi-Rubro",
  currencySymbol: "S/",
  orderCodePrefix: "CD",
  demoNotice:
    "© 2026 Carta Digital Multi-Rubro · Modelo de demostración comercial (marcas, cartas y precios referenciales).",
  footerServicesLabel: "Demo interactivo · Delivery · Para llevar",
  seo: {
    defaultTitle:
      "Carta Digital — Puerto Limón Cevichería, Fuego Urbano Burgers & Brasa Dorada Pollería",
    titleTemplate: "%s | Carta Digital",
    description:
      "Modelo demostración de carta digital con 3 rubros: Puerto Limón (Cevichería), Fuego Urbano (Burgers & Fast Food) y Brasa Dorada (Pollería & Parrillas). Pedidos directos por WhatsApp.",
    ogTitle:
      "Carta Digital — Cevichería, Burgers & Pollería | Pedidos por WhatsApp",
    ogDescription:
      "Explora tres rubros gastronómicos en una sola web: ceviches frescos, burgers smash al fuego y pollo a la brasa. Arma tu pedido y envíalo por WhatsApp.",
    twitterDescription:
      "Modelo demostración de carta digital para cevichería, hamburguesería y pollería con pedido directo por WhatsApp.",
    ogImage: "/images/og-preview.jpg",
    ogImageAlt: "Carta Digital Multi-Rubro — Cevichería, Burgers y Pollería",
    keywords: [
      "Puerto Limón Cevichería",
      "Fuego Urbano Burgers",
      "Brasa Dorada Pollería",
      "cevichería",
      "hamburguesas smash",
      "pollo a la brasa",
      "carta digital",
      "delivery WhatsApp",
    ],
  },
  contact: {
    whatsapp: {
      number: "51902755143",
      displayNumber: "+51 902 755 143",
    },
    address: "Av. Principal 450, Miraflores",
    socials: {
      instagram: {
        id: "instagram",
        name: "Instagram",
        url: "https://instagram.com/cartadigital.demo",
        handle: "@cartadigital.demo",
      },
      tiktok: {
        id: "tiktok",
        name: "TikTok",
        url: "https://tiktok.com/@cartadigital.demo",
        handle: "@cartadigital.demo",
      },
      facebook: {
        id: "facebook",
        name: "Facebook",
        url: "https://facebook.com/cartadigital.demo",
        handle: "Carta Digital Demo",
      },
    },
    deliveryApps: {
      rappi: {
        id: "rappi",
        name: "Rappi",
        url: "https://www.rappi.com.pe/",
        brandColor: "#FF441F",
      },
      pedidosya: {
        id: "pedidosya",
        name: "PedidosYa",
        url: "https://www.pedidosya.com.pe/",
        brandColor: "#FA0050",
      },
    },
  },
};

export const SITE_CONTACT: SiteContactConfig = SITE_CONFIG.contact;

export const SOCIAL_CHANNELS: SocialChannel[] = [
  SITE_CONTACT.socials.instagram,
  SITE_CONTACT.socials.tiktok,
  SITE_CONTACT.socials.facebook,
];

export const DELIVERY_APP_CHANNELS: DeliveryAppChannel[] = [
  SITE_CONTACT.deliveryApps.rappi,
  SITE_CONTACT.deliveryApps.pedidosya,
];
