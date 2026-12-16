import { FiExternalLink, FiMapPin, FiPhone } from "react-icons/fi";
import { DELIVERY_APP_CHANNELS, SITE_CONTACT } from "@/data";

export function FooterContact() {
  return (
    <div className="lg:col-span-3">
      <h3 className="font-display text-[11px] font-bold tracking-widest text-primary-foreground/55 uppercase">
        Contacto y ubicación
      </h3>

      <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
        <li className="flex items-start gap-2.5">
          <FiMapPin
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-primary-foreground/60"
          />
          <span>{SITE_CONTACT.address}</span>
        </li>

        <li className="flex items-center gap-2.5">
          <FiPhone
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-primary-foreground/60"
          />
          <span>{SITE_CONTACT.whatsapp.displayNumber}</span>
        </li>
      </ul>

      {/* Plataformas de delivery en formato formal y limpio */}
      <div className="mt-6 border-t border-white/10 pt-5">
        <p className="font-display text-[11px] font-bold tracking-widest text-primary-foreground/55 uppercase">
          También disponibles en
        </p>
        <ul className="mt-3 space-y-2 text-sm">
          {DELIVERY_APP_CHANNELS.map((app) => (
            <li key={app.id}>
              <a
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-primary-foreground/80 transition-colors hover:text-white"
              >
                <span className="inline-flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: app.brandColor }}
                  />
                  <span className="font-medium">{app.name}</span>
                </span>
                <FiExternalLink
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-primary-foreground/50"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
