import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Outfit } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://njsinfo.com"),
  title: "NJS Infra Projects | Engineering Infrastructure. Crafting Exceptional Spaces.",
  description:
    "NJS Infra Projects is a Dombivali- and Mumbai-based civil and interior contracting firm delivering integrated turnkey solutions for residential and commercial spaces across Dombivli, Thane, Kalyan, Navi Mumbai, and MMR.",
  openGraph: {
    title: "NJS Infra Projects | Turnkey Civil & Interior Contracting",
    description:
      "Engineering Infrastructure. Crafting Exceptional Spaces. Single-point execution partner for civil finishing, custom carpentry, and electrical MEP across MMR.",
    url: "https://njsinfo.com",
    siteName: "NJS Infra Projects",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NJS Infra Projects | Turnkey Civil & Interior Contracting",
    description:
      "Integrated turnkey civil and interior contracting for residential and commercial spaces across MMR.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${outfit.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-white text-[#111827] antialiased selection:bg-[#EA580C]/15 selection:text-[#111827]">
        {children}
      </body>
    </html>
  );
}
