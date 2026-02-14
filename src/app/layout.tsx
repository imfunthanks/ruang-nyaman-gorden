import type { Metadata } from "next";
import { Lato, Playfair_Display } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyWhatsApp } from "@/components/StickyWhatsApp";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
  preload: true,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ruang-nyaman.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ruang Nyaman Gorden - Transformasi Rumah Anda",
    template: "%s | Ruang Nyaman Gorden",
  },
  description:
    "Lihat langsung hasil pemasangan gorden kami di rumah pelanggan. Konsultasi gratis untuk pilihan gorden yang sesuai dengan ruangan Anda. Melayani area Tasikmalaya dan sekitarnya.",
  keywords: [
    "gorden",
    "curtain",
    "gorden tasikmalaya",
    "interior",
    "rumah",
    "dekorasi",
    "vitrase",
    "blackout",
    "pemasangan gorden",
    "gorden custom",
  ],
  authors: [{ name: "Ruang Nyaman Gorden" }],
  creator: "Ruang Nyaman Gorden",
  publisher: "Ruang Nyaman Gorden",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Ruang Nyaman Gorden",
    title: "Ruang Nyaman Gorden - Satu Gorden Bisa Mengubah Suasana Rumah",
    description:
      "Lihat langsung hasil pemasangan gorden kami. Konsultasi gratis! Melayani area Tasikmalaya dan sekitarnya.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Ruang Nyaman Gorden - Konsultasi Gratis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ruang Nyaman Gorden - Transformasi Rumah Anda",
    description:
      "Satu Gorden Bisa Mengubah Suasana Rumah. Konsultasi gratis via WhatsApp.",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${lato.variable} ${playfair.variable} bg-background-cream text-text-main font-body antialiased overflow-x-hidden min-h-screen flex flex-col`}
      >
        <Header />
        <main id="main-content" className="flex-grow w-full max-w-[1024px] mx-auto px-4 pb-24 md:px-8" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <StickyWhatsApp />
      </body>
    </html>
  );
}
