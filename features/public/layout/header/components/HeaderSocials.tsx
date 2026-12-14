import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import { RESTAURANT_CONFIG } from "@/features/public/data/menu-data";

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: RESTAURANT_CONFIG.socials.instagram,
    Icon: FaInstagram,
  },
  {
    name: "TikTok",
    href: RESTAURANT_CONFIG.socials.tiktok,
    Icon: FaTiktok,
  },
  {
    name: "Facebook",
    href: RESTAURANT_CONFIG.socials.facebook,
    Icon: FaFacebookF,
  },
] as const;

export function HeaderSocials() {
  return (
    <nav
      aria-label="Redes sociales"
      className="hidden items-center gap-1.5 md:flex"
    >
      {SOCIAL_LINKS.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          title={name}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground shadow-2xs transition-all hover:border-cta hover:text-cta"
        >
          <Icon aria-hidden="true" className="h-4 w-4" />
        </a>
      ))}
    </nav>
  );
}
