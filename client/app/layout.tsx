import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import GoogleAnalytics from "./components/GoogleAnalytics";
import MobileCtaBar from "./components/MobileCtaBar";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/footer/SiteFooter";
import { organizationJsonLd, SITE_URL } from "./seo";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "School Support, Summer Camps, App & Web Development | INPHA",
    template: "%s | INPHA",
  },
  description:
    "School policy development, teacher training, campus setup, student summer & winter camps, plus custom app, website & creative design. Book a free consultation.",
  openGraph: {
    type: "website",
    siteName: "INPHA",
    title: "School Support, Summer Camps, App & Web Development | INPHA",
    description:
      "School support, student summer & winter camps, skill labs, and custom app, website & brand design services under one roof.",
    url: SITE_URL,
    locale: "en_IN",
    images: [
      {
        url: `${SITE_URL}/images/school-campus-planning.jpg`,
        width: 1200,
        height: 630,
        alt: "INPHA — School Support, Summer Camps, App & Web Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${SITE_URL}/images/school-campus-planning.jpg`],
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="m-0 overflow-x-clip bg-[#f7fafc] pb-20 font-sans text-[#123864] md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SiteHeader />
        <main className="min-w-0 overflow-x-clip">{children}</main>
        <SiteFooter />
        <MobileCtaBar />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
