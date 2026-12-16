import { FiClock, FiMapPin } from "react-icons/fi";
import { SITE_CONTACT } from "@/data";

interface MobileMenuInfoProps {
  scheduleLabel: string;
}

export function MobileMenuInfo({ scheduleLabel }: MobileMenuInfoProps) {
  return (
    <div className="space-y-2.5 border-t border-border/70 pt-5 text-xs text-muted-foreground">
      <p className="flex items-center gap-2.5">
        <FiClock className="h-3.5 w-3.5 shrink-0 text-foreground/70" />
        <span>{scheduleLabel}</span>
      </p>
      <p className="flex items-start gap-2.5">
        <FiMapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-foreground/70" />
        <span>{SITE_CONTACT.address}</span>
      </p>
    </div>
  );
}
