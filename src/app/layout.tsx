import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer, WhatsAppFab } from "@/components/Footer";
import { site, products } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Credad Capital | Home Loan Solutions", template: "%s | Credad Capital" },
  description: "Credad Capital helps you explore home loans, balance transfers and loans against property.",
  openGraph: {
    siteName: site.name,
    title: "Credad Capital | Home Loan Solutions",
    description: "Explore home loans, balance transfers and loans against property with guidance from Credad Capital.",
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#091b30" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: site.name,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  description: "Loan facilitation for home loans, loans against property and home loan balance transfers.",
  areaServed: "IN",
  makesOffer: products.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: p.title } })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
