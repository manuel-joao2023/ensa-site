import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { CookieBanner } from "@/components/layout/cookie-banner";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { OrganizationJsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/data/site";
import "./globals.css";

const sans = Inter({
  variable: "--font-ensa-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-ensa-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "ENSA - Seguros de Angola",
    template: "%s | ENSA",
  },
  description: siteConfig.description,
  applicationName: "ENSA",
  authors: [{ name: siteConfig.legalName }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_AO",
    url: siteConfig.url,
    siteName: siteConfig.legalName,
    title: "ENSA - Seguros de Angola",
    description: siteConfig.description,
    images: [{ url: "/ensa/home-feature.jpg", width: 1280, height: 570, alt: "ENSA Seguros de Angola" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ENSA - Seguros de Angola",
    description: siteConfig.description,
    images: ["/ensa/home-feature.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-AO" className={`${sans.variable} ${mono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a className="skip-link" href="#conteudo">
          Saltar para o conteudo
        </a>
        <OrganizationJsonLd />
        <Header />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
