"use client";

import { FaWhatsapp } from "react-icons/fa6";

interface WhatsAppFloatingButtonProps {
  href: string;
  label?: string;
}

export function WhatsAppFloatingButton({
  href,
  label = "Chatear por WhatsApp",
}: WhatsAppFloatingButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="group fixed right-4 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 ring-2 ring-white/25 transition-all duration-200 hover:scale-105 hover:bg-[#1EBE5D] active:scale-95 sm:right-6 sm:bottom-6"
    >
      <span className="pointer-events-none absolute right-16 hidden translate-x-1 whitespace-nowrap rounded-xl bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground opacity-0 shadow-md ring-1 ring-white/10 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        {label}
      </span>

      <FaWhatsapp aria-hidden="true" className="h-7 w-7" />
    </a>
  );
}
