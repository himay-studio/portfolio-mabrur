import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans, Amiri } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ClientEffects from "@/components/ClientEffects";
import PageTransition from "@/components/PageTransition";
import WelcomeModal from "@/components/WelcomeModal";
import FloatingCta from "@/components/FloatingCta";
import { GtmBodyNoscript, MetaPixelScript } from "@/components/Analytics";
import LeadTracking from "@/components/LeadTracking";
import { GTM_ID, PORTFOLIO_CATEGORY } from "@/lib/analytics";
import { CartProvider } from "@/components/cart/CartContext";
import CartDrawer from "@/components/cart/CartDrawer";
import CheckoutModal from "@/components/cart/CheckoutModal";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--fraunces" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap", variable: "--jakarta" });
const amiri = Amiri({ subsets: ["arabic", "latin"], weight: ["400", "700"], display: "swap", variable: "--amiri" });

// R40: portfolio URL references use the custom domain, never pages.dev.
const SITE = "https://portfolio-mabrur.himaystudio.com";

// R35: portfolio-branded meta override (self-canonical, Mabrur is a fictional
// demo brand, not a live paying client). No em/en-dash (R11).
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Mabrur - Portfolio Website by Himay Studio",
    template: "%s | Mabrur Umroh & Haji",
  },
  description:
    "Live preview website Mabrur. Proyek pembuatan website profesional oleh Himay Studio. Ingin buat web seperti ini? Hubungi kami.",
  alternates: {
    canonical: SITE,
  },
  manifest: "/manifest.json",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon-32.png", type: "image/png", sizes: "32x32" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Mabrur - Portfolio Website by Himay Studio",
    description:
      "Live preview website Mabrur. Proyek pembuatan website profesional oleh Himay Studio. Ingin buat web seperti ini? Hubungi kami.",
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
        {/* R36: GTM head snippet, placed as high as possible. Must live directly
            in app/layout.tsx (Next's beforeInteractive contract), so it is not
            extracted into Analytics.tsx like the other tracking scripts. */}
        {/* HIM-356: push the classification dimension before the GTM loader
            runs so any container variable reading it sees the value on the
            very first event. Absent category means this push is skipped. */}
        <Script id="gtm-head" strategy="beforeInteractive">
          {`${PORTFOLIO_CATEGORY ? `window.dataLayer=window.dataLayer||[];window.dataLayer.push({portfolio_category:${JSON.stringify(PORTFOLIO_CATEGORY)}});` : ""}(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <GtmBodyNoscript />
        <MetaPixelScript />
        {/* HIM-360: wires the previously-dead trackEvent() Lead/Contact calls */}
        <LeadTracking />
        <Script id="himsso-config" strategy="beforeInteractive">{`window.HimaySsoConfig={endpoint:"https://himaystudio-sso.fahimafauziah0509.workers.dev"};`}</Script>
        <Script src="/himaystudio-sso.js" strategy="afterInteractive" />
        <CartProvider>
          <AnnouncementBar />
          <Header />
          <main>
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <WhatsAppFloat />
          <FloatingCta />
          <ClientEffects />
          <CartDrawer />
          <WelcomeModal />
          <CheckoutModal />
        </CartProvider>
      </body>
    </html>
  );
}
