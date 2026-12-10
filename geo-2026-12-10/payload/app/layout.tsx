import type { Metadata } from "next";
import { headers } from "next/headers";
import AnalyticsEvents from "./components/analytics-events";
import AnalyticsConsent from "./components/analytics-consent";
import ConversionTracking from "./components/conversion-tracking";
import MobileDock from "./components/mobile-dock";
import "./globals.css";
import "./zenith-premium.css";
import "./mobile-app.css";
import "./knowledge-editorial.css";
import "./region-pages.css";
import "./brands.css";
import "./impact-interface.css";
import "./editorial-interface.css";
import "./tokens.css";
import "./renewal.css";
import "./boffi-interface.css";
import "./localized-editorial.css";
import { locationSchema } from "./location-schema";
import { organizationSchema } from "./company-schema";

export const metadata: Metadata = {
  metadataBase: new URL("https://zenithporcelain.com"),
  title: { default: "Zenith Porcelain | Porselen Yüzey Mühendisliği", template: "%s | Zenith Porcelain" },
  description: "Porselen mutfak ve banyo tezgâhı, masa, lavabo, mimari yüzey, CNC, su jeti ve cam-porselen laminasyonu. Dijital ölçümden montaja tek teknik ekip.",
  keywords: ["porselen tezgah", "porselen masa", "porselen lavabo", "porselen kesim", "cam porselen laminasyon", "Eskişehir"],
  authors: [{ name: "Zenith Porcelain", url: "https://zenithporcelain.com" }],
  creator: "Zenith Porcelain",
  publisher: "Zenith Porcelain",
  category: "Porselen yüzey işleme ve mimari üretim",
  verification: {
    other: {
      "msvalidate.01": "2D8F0C2CA81CDC5B9B7BA7E55018DC31",
    },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: { title: "Zenith Porcelain | Porselen Yüzey Mühendisliği", description: "Dijital ölçümden CNC ve su jeti kesime, özel üretimden montaja: porselen yüzeyleri gerçek mekânlar için çalışan ürünlere dönüştürüyoruz.", type: "website", locale: "tr_TR", siteName: "Zenith Porcelain", images: [{url:"/images/zenith-hero-kitchen-1800.jpg",width:1200,height:630,alt:"Zenith Porcelain porselen mutfak adası uygulaması"}] },
  twitter: { card: "summary_large_image", title: "Zenith Porcelain | Porselen Yüzey Mühendisliği", description: "Porselen tezgâh, lavabo, masa ve mimari yüzeylerde ölçümden montaja entegre üretim.", images: ["/images/zenith-hero-kitchen-1800.jpg"] },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};


export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestHeaders = await headers();
  const nonce = requestHeaders.get("x-nonce") || undefined;
  const pathname = requestHeaders.get("x-zenith-pathname") || "/";
  const locale = pathname.split("/").filter(Boolean)[0];
  const language = ["en", "es", "de", "ar", "it"].includes(locale) ? locale : "tr";
  const direction = language === "ar" ? "rtl" : "ltr";

  return (
    <html lang={language} dir={direction}>
      <head>{["inter-latin","inter-latin-ext","newsreader-latin","newsreader-latin-ext"].map(font=><link key={font} rel="preload" href={`/fonts/${font}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous"/>)}</head>
      <body className="antialiased impact-interface editorial-interface">
        <a className="rn-skip" href="#main-content">{{en:"Skip to content",de:"Zum Inhalt",es:"Ir al contenido",it:"Vai al contenuto",ar:"انتقل إلى المحتوى",tr:"İçeriğe geç"}[language]}</a>
        <AnalyticsEvents />
        <ConversionTracking />
        <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [organizationSchema, {"@type":"WebSite","@id":"https://zenithporcelain.com/#website",url:"https://zenithporcelain.com",name:"Zenith Porcelain",publisher:{"@id":"https://zenithporcelain.com/#organization"},inLanguage:["tr","en","de","es","it","ar"]}, ...locationSchema["@graph"]] }) }} />
        {children}
        <AnalyticsConsent />
        <MobileDock />

      </body>
    </html>
  );
}
