import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import { SOCIAL_CHANNELS } from "@/data";
import type { SocialPlatform } from "@/types";

const SOCIAL_ICONS: Record<SocialPlatform, IconType> = {
  instagram: FaInstagram,
  tiktok: FaTiktok,
  facebook: FaFacebookF,
};

export function MobileMenuSocials() {
  return (
    <div className="border-t border-border/70 px-5 py-4">
      <div className="flex items-center justify-center gap-6">
        {SOCIAL_CHANNELS.map((channel) => {
          const Icon = SOCIAL_ICONS[channel.id];
          return (
            <a
              key={channel.id}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={channel.name}
              className="p-1.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icon aria-hidden="true" className="h-4.5 w-4.5" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
