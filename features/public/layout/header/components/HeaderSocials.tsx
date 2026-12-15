import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import { SOCIAL_CHANNELS } from "@/data";
import type { SocialPlatform } from "@/types";

const SOCIAL_ICONS: Record<SocialPlatform, IconType> = {
  instagram: FaInstagram,
  tiktok: FaTiktok,
  facebook: FaFacebookF,
};

export function HeaderSocials() {
  return (
    <nav
      aria-label="Redes sociales"
      className="hidden items-center gap-1.5 md:flex"
    >
      {SOCIAL_CHANNELS.map((channel) => {
        const Icon = SOCIAL_ICONS[channel.id];
        return (
          <a
            key={channel.id}
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={channel.name}
            title={`${channel.name} (${channel.handle})`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground shadow-2xs transition-all hover:border-cta hover:text-cta"
          >
            <Icon aria-hidden="true" className="h-4 w-4" />
          </a>
        );
      })}
    </nav>
  );
}
