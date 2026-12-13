import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageEnhancer from "@/components/PageEnhancer";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Consultancy Mania · Study abroad consultancy for Pakistani students",
    template: "%s · Consultancy Mania",
  },
  description: site.description,
  icons: { icon: "/img/mark.png" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_PK",
    images: [{ url: "/img/hero-students.jpg", width: 1400, height: 786 }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0A2658",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/img/mark.png`,
  email: site.email,
  telephone: site.phoneDisplay,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "PK" },
  sameAs: [site.instagramUrl, site.facebookUrl, site.tiktokUrl, site.youtubeUrl],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <a href={site.whatsappUrl} className="wa" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
          <span className="dot" style={{ background: "#fff" }} />
          WhatsApp
        </a>
        <PageEnhancer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
