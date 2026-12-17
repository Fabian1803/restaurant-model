export type SocialPlatform = "instagram" | "tiktok" | "facebook";

export type DeliveryPlatform = "rappi" | "pedidosya";

export interface SocialChannel {
  id: SocialPlatform;
  name: string;
  url: string;
  handle: string;
}

export interface DeliveryAppChannel {
  id: DeliveryPlatform;
  name: string;
  url: string;
  brandColor: string;
}

export interface SiteContactConfig {
  whatsapp: {
    number: string;
    displayNumber: string;
  };
  address: string;
  socials: Record<SocialPlatform, SocialChannel>;
  deliveryApps: Record<DeliveryPlatform, DeliveryAppChannel>;
}

export interface SiteSeoConfig {
  defaultTitle: string;
  titleTemplate: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  twitterDescription: string;
  ogImage: string;
  ogImageAlt: string;
  keywords: string[];
}

export interface SiteConfig {
  /** Nombre general del grupo / demostración */
  groupName: string;
  /** Símbolo monetario global */
  currencySymbol: string;
  /** Prefijo para códigos de boleta digital */
  orderCodePrefix: string;
  /** Aviso legal de demostración mostrado en el footer */
  demoNotice: string;
  /** Etiqueta de servicios del footer */
  footerServicesLabel: string;
  /** Metadatos globales de SEO y Open Graph */
  seo: SiteSeoConfig;
  /** Canales de contacto, redes y apps de delivery */
  contact: SiteContactConfig;
}
