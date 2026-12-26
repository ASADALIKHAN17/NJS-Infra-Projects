import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono, Outfit } from "next/font/google";
import "./globals.css";
import { JsonLd } from "../src/components/JsonLd";
import { getSiteSchema } from "../src/lib/schema";
import { SITE_URL } from "../src/data/businessData";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteSchema = getSiteSchema();

const TITLE = "Civil & Interior Contractor in Dombivli & MMR | NJS Infra Projects";
const DESCRIPTION =
  "Turnkey civil and interior contracting in Dombivli, Thane, Kalyan & Navi Mumbai — civil finishing, custom carpentry, electrical & MEP under one roof.";
const OG_TITLE = "NJS Infra Projects | Turnkey Civil & Interior Contracting";
const OG_DESCRIPTION =
  "Single-point turnkey execution for residential and commercial interiors across Dombivli, Thane, Kalyan, Navi Mumbai & MMR — civil, carpentry & MEP.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | NJS Infra Projects",
  },
  description: DESCRIPTION,
  applicationName: "NJS Infra Projects",
  keywords: [
    "NJS Infra Projects",
    "turnkey interior contractor Dombivli",
    "civil and interior contractor Mumbai",
    "interior contractor Thane",
    "modular carpentry MMR",
    "electrical and MEP contractor Navi Mumbai",
    "commercial fit-out contractor MMR",
  ],
  authors: [{name: "NJS Infra Projects"}],
  creator: "NJS Infra Projects",
  publisher: "NJS Infra Projects",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: "/",
    siteName: "NJS Infra Projects",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "NJS Infra Projects — Engineering Infrastructure. Crafting Exceptional Spaces.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description:
      "Integrated turnkey civil and interior contracting for residential and commercial spaces across MMR.",
    images: ["/og-image.jpg"],
  },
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
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#C2410C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`scroll-smooth ${outfit.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-white text-[#111827] antialiased selection:bg-[#EA580C]/15 selection:text-[#111827]">
        <JsonLd data={siteSchema} />
        {children}
      </body>
    </html>
  );
}
