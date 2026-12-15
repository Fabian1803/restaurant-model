import type {
  DeliveryAppChannel,
  SiteContactConfig,
  SocialChannel,
} from "@/types";

/**
 * Fuente única de verdad para WhatsApp, redes sociales y apps de delivery.
 * Modifica aquí los enlaces reales del cliente y se actualizarán en toda la web.
 */
export const SITE_CONTACT: SiteContactConfig = {
  whatsapp: {
    number: "51902755143",
    displayNumber: "+51 902 755 143",
  },
  address: "Av. Principal 450, Miraflores",
  socials: {
    instagram: {
      id: "instagram",
      name: "Instagram",
      url: "https://instagram.com/los7machos.pe",
      handle: "@los7machos.pe",
    },
    tiktok: {
      id: "tiktok",
      name: "TikTok",
      url: "https://tiktok.com/@los7machos.pe",
      handle: "@los7machos.pe",
    },
    facebook: {
      id: "facebook",
      name: "Facebook",
      url: "https://facebook.com/los7machos.pe",
      handle: "Los 7 Machos",
    },
  },
  deliveryApps: {
    rappi: {
      id: "rappi",
      name: "Rappi",
      url: "https://www.rappi.com.pe/restaurantes/los-7-machos",
      brandColor: "#FF441F",
    },
    pedidosya: {
      id: "pedidosya",
      name: "PedidosYa",
      url: "https://www.pedidosya.com.pe/restaurantes/lima/los-7-machos-menu",
      brandColor: "#FA0050",
    },
  },
};

export const SOCIAL_CHANNELS: SocialChannel[] = [
  SITE_CONTACT.socials.instagram,
  SITE_CONTACT.socials.tiktok,
  SITE_CONTACT.socials.facebook,
];

export const DELIVERY_APP_CHANNELS: DeliveryAppChannel[] = [
  SITE_CONTACT.deliveryApps.rappi,
  SITE_CONTACT.deliveryApps.pedidosya,
];
