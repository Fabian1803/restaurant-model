import { FiExternalLink } from "react-icons/fi";
import { DELIVERY_APP_CHANNELS } from "@/data";

export function MobileMenuDeliveryApps() {
  return (
    <div className="border-t border-border/70 pt-5">
      <p className="text-[11px] font-bold tracking-widest text-muted-foreground uppercase">
        También en
      </p>
      <ul className="mt-2.5 space-y-2">
        {DELIVERY_APP_CHANNELS.map((app) => (
          <li key={app.id}>
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-1.5 text-sm font-medium text-foreground transition-colors hover:text-cta"
            >
              <span className="inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: app.brandColor }}
                />
                <span>{app.name}</span>
              </span>
              <FiExternalLink
                aria-hidden="true"
                className="h-3.5 w-3.5 text-muted-foreground"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
