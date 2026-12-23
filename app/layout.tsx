import type { Metadata } from "next";
import { SITE_URL, siteUrl } from "@/lib/seo";
import { TOPLAM, sayiTr } from "@/src/data/envanter";
import { Inter, Montserrat } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { MobilTeklifCubugu } from "@/components/MobilTeklifCubugu";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-inter",
});

// Display — marka kiti başlık fontu Montserrat (SemiBold/Bold).
// SADECE h1/h2 ve büyük rakamlarda kullanılır (bkz. globals.css).
const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Objektif Kriter — Türkiye OOH Reklam",
    template: "%s | Objektif Kriter",
  },
  description:
    `Türkiye genelinde ${TOPLAM.il} il, ${sayiTr(TOPLAM.unite)} reklam ünitesi. Billboard, CLP, megalight ve dijital OOH çözümleri.`,
  keywords: [
    "OOH reklam",
    "outdoor reklam",
    "billboard",
    "CLP raket",
    "megalight",
    "Türkiye reklam ajansı",
  ],
  authors: [{ name: "Objektif Kriter" }],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "Objektif Kriter",
    title: "Objektif Kriter — Türkiye OOH Reklam",
    description:
      `Türkiye genelinde ${TOPLAM.il} il, ${sayiTr(TOPLAM.unite)} reklam ünitesi için OOH çözümleri.`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Objektif Kriter — Türkiye OOH Reklam",
    description:
      `Türkiye genelinde ${TOPLAM.il} il, ${sayiTr(TOPLAM.unite)} reklam ünitesi için OOH çözümleri.`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="flex flex-col min-h-screen">
        <a href="#main" className="skip-link">
          İçeriğe atla
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        {/* Çerez onay bandı KALDIRILDI (KVKK paketi): site yalnız zorunlu çerez
            kullanır, Çerez Politikası uyarınca onay bandı gerekmez. İleride
            analitik/pazarlama çerezi eklenirse geri açılır. */}
        <WhatsAppFloat />
        {/* M1: mobilde ~1 ekran kaydırınca beliren sabit "Teklif Al" çubuğu */}
        <MobilTeklifCubugu />
        {/* Organization JSON-LD — SEO temeli */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Objektif Kriter",
              url: SITE_URL,
              logo: siteUrl("/logo.png"),
              description:
                `Türkiye genelinde ${TOPLAM.il} ilde billboard, CLP, megalight, LED ve dijital OOH reklam çözümleri.`,
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+90-552-918-58-64",
                contactType: "sales",
                email: "satis@objektifkriter.com.tr",
                areaServed: "TR",
                availableLanguage: ["Turkish"],
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "İstanbul",
                addressCountry: "TR",
              },
              sameAs: [
                "https://www.linkedin.com/company/objektifkriter/",
                "https://www.instagram.com/objektifkriter/",
              ],
            }),
          }}
        />
        {/* LocalBusiness JSON-LD — yerel arama görünürlüğü (T6) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": siteUrl("/#localbusiness"),
              name: "Objektif Kriter",
              legalName: "Objektif Kriter Reklam Pazarlama Ticaret Limited Şirketi",
              image: siteUrl("/logo.png"),
              url: SITE_URL,
              telephone: "+905529185864",
              email: "satis@objektifkriter.com.tr",
              priceRange: "$$",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Gümüşsuyu Mah. İnönü Cad. Zampak Apt. No: 7/5",
                addressLocality: "Beyoğlu",
                addressRegion: "İstanbul",
                addressCountry: "TR",
              },
              areaServed: { "@type": "Country", name: "Türkiye" },
              description:
                `Türkiye genelinde ${TOPLAM.il} il, ${TOPLAM.mecra} mecra türü, ${sayiTr(TOPLAM.unite)} reklam ünitesi ile açıkhava reklam ve mecra planlama.`,
            }),
          }}
        />
        <SpeedInsights />
      </body>
    </html>
  );
}