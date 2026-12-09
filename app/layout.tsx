import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import JsonLd from "@/components/JsonLd";
import Consent from "@/components/Consent";
import { homeDescription, homeTitle, siteGraph } from "@/data/seo";
import { isFilled, site } from "@/data/site";
import "./globals.css";

const sans = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: homeTitle, template: "%s | HVC Agency" },
  description: homeDescription,
  applicationName: site.name,
  ...(isFilled(site.publisher) && {
    authors: [{ name: site.publisher, url: site.url }],
    creator: site.publisher,
  }),
  publisher: site.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.name,
    title: homeTitle,
    description: homeDescription,
  },
  twitter: { card: "summary_large_image" },
  verification: {
    ...(isFilled(site.googleVerification) && { google: site.googleVerification }),
    ...(isFilled(site.bingVerification) && {
      other: { "msvalidate.01": site.bingVerification },
    }),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={sans.variable}>
      <body className="font-sans antialiased">
        <noscript>
          <style>{`.rv-word{transform:none!important}.step{opacity:1!important}`}</style>
        </noscript>
        <a
          href="#contenu"
          className="sr-only z-50 bg-bg p-3 focus:not-sr-only focus:fixed focus:left-2 focus:top-2"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <BackToTop />
        <JsonLd data={siteGraph} />
        {isFilled(site.analyticsId) && (
          <Consent
            analyticsId={site.analyticsId}
            adsId={isFilled(site.adsId) ? site.adsId : undefined}
          />
        )}
      </body>
    </html>
  );
}
