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
