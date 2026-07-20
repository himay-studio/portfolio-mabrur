import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans, Amiri } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ClientEffects from "@/components/ClientEffects";
import WelcomeModal from "@/components/WelcomeModal";
import { CartProvider } from "@/components/cart/CartContext";
import CartDrawer from "@/components/cart/CartDrawer";
import CheckoutModal from "@/components/cart/CheckoutModal";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--fraunces" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap", variable: "--jakarta" });
const amiri = Amiri({ subsets: ["arabic", "latin"], weight: ["400", "700"], display: "swap", variable: "--amiri" });

const SITE = "https://himaystudio-portfolio-mabrur.pages.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Mabrur Umroh & Haji, Menjadi Tamu Allah dengan Tenang",
    template: "%s | Mabrur Umroh & Haji",
  },
  description:
    "Mabrur Umroh & Haji, travel ibadah berizin Kemenag (PPIU U.556/2020, PIHK 716/2021). Rombongan kecil, pembimbing berpengalaman, hotel dekat Haram. Umroh Reguler, Plus, Ramadhan, Haji Plus, Wisata Religi.",
  manifest: "/manifest.json",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon-32.png", type: "image/png", sizes: "32x32" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Mabrur Umroh & Haji, Menjadi Tamu Allah dengan Tenang",
    description:
      "Travel ibadah berizin Kemenag. Umroh & Haji Plus dengan rombongan kecil, pembimbing berpengalaman, hotel dekat Haram.",
    url: SITE,
    siteName: "Mabrur Umroh & Haji",
    images: [{ url: "/img/og.jpg", width: 1200, height: 630 }],
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B5D3B",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${fraunces.variable} ${jakarta.variable} ${amiri.variable}`}>
      <body>
        <Script id="himsso-config" strategy="beforeInteractive">{`window.HimaySsoConfig={endpoint:"https://himaystudio-sso.fahimafauziah0509.workers.dev"};`}</Script>
        <Script src="/himaystudio-sso.js" strategy="afterInteractive" />
        <CartProvider>
          <AnnouncementBar />
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
          <ClientEffects />
          <CartDrawer />
          <WelcomeModal />
          <CheckoutModal />
        </CartProvider>
      </body>
    </html>
  );
}
