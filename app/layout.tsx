import type { Metadata, Viewport } from "next";
import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  process.env.DEPLOY_PRIME_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
  "https://los7machos.netlify.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0B2E4E" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Los 7 Machos — Cevichería de Día & Fast Food de Noche | Carta Digital",
    template: "%s | Los 7 Machos",
  },
  description:
    "Pide online en Los 7 Machos y una Concha (Cevichería de día) y 7 Machos Fast Food (Burgers y combos de noche). Escoge tus platos y envía tu pedido directo por WhatsApp.",
  keywords: [
    "Los 7 Machos",
    "Los 7 Machos y una Concha",
    "7 Machos Fast Food",
    "cevichería",
    "ceviche peruano",
    "hamburguesas smash",
    "comida rápida",
    "carta digital",
    "delivery WhatsApp",
  ],
  authors: [{ name: "Los 7 Machos" }],
  creator: "Los 7 Machos",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/images/logos/icon-01.webp", type: "image/webp" }],
    apple: "/images/logos/icon-01.webp",
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "/",
    siteName: "Los 7 Machos",
    title: "Los 7 Machos — Cevichería de Día & Fast Food de Noche",
    description:
      "Ceviches frescos durante el día y burgers smash, salchipapas y combos por la noche. Arma tu pedido desde nuestra carta digital y envíalo directo por WhatsApp.",
    images: [
      {
        url: "/images/og-cover.jpg?v=2",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Los 7 Machos y una Concha — Cevichería peruana y carta digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Los 7 Machos — Cevichería de Día & Fast Food de Noche",
    description:
      "Pesca fresca del día en nuestra cevichería y antojos nocturnos al fuego. Pide rápido por WhatsApp.",
    images: ["/images/og-cover.jpg?v=2"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-theme="day"
      suppressHydrationWarning
      className={`${montserrat.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
