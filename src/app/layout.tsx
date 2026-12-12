import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import Footer from "@/components/sections/globales/Footer";
import FloatingWhatsApp from "@/components/sections/globales/FloatingWhatsApp";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import GSAPRouteWatcher from "@/components/providers/GSAPRouteWatcher";
import "./globals.css";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { siteConfig } from "@/config/site.config";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.siteUrl),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.defaultDescription,
  keywords: [...siteConfig.seo.keywords],
  openGraph: {
    type: "website",
    locale: siteConfig.seo.locale,
    url: siteConfig.seo.siteUrl,
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    siteName: siteConfig.brand.name,
    ...(siteConfig.seo.ogImage
      ? {
          images: [
            {
              url: siteConfig.seo.ogImage,
              width: 1200,
              height: 630,
              alt: siteConfig.brand.name,
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    ...(siteConfig.seo.ogImage ? { images: [siteConfig.seo.ogImage] } : {}),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const rawGtm = (
    process.env.NEXT_PUBLIC_GTM_ID ||
    process.env.GTM_ID ||
    ""
  ).trim();
  const rawGa = (
    process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ||
    process.env.GA4_MEASUREMENT_ID ||
    process.env.GA4_ID ||
    ""
  ).trim();

  const gtmId = rawGtm.startsWith("GTM-") ? rawGtm : "";
  const gaId = rawGa.startsWith("G-")
    ? rawGa
    : rawGtm.startsWith("G-")
      ? rawGtm
      : "";

  const rawMetaPixel = (
    process.env.NEXT_PUBLIC_META_PIXEL_ID ||
    process.env.PIXEL_META_ID ||
    ""
  ).trim();
  const metaPixelId = /^\d{10,20}$/.test(rawMetaPixel) ? rawMetaPixel : "";

  return (
    <html lang="es" className={`${cormorantGaramond.variable} ${montserrat.variable} overflow-x-clip`} data-scroll-behavior="smooth">
      {gtmId ? <GoogleTagManager gtmId={gtmId} /> : null}
      {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      <body className="antialiased overflow-x-clip">
        {metaPixelId ? (
          <>
            <Script id="meta-pixel-init" strategy="afterInteractive">
              {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init', '${metaPixelId}');fbq('track', 'PageView');`}
            </Script>
            <noscript>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                height="1"
                width="1"
                style={{ display: "none" }}
                src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
                alt=""
              />
            </noscript>
          </>
        ) : null}
        <SmoothScrollProvider>
          <div className="relative w-full max-w-full overflow-x-clip">
            <main
              id="site-content"
              className="flex flex-col items-center justify-center w-full max-w-full min-h-screen overflow-x-clip"
            >
              <GSAPRouteWatcher />
              {children}
            </main>
          </div>
          <Footer />
          <FloatingWhatsApp />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
