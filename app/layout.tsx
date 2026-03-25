import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "CookingConverter — The Most Accurate Cooking Unit Converter",
    template: "%s | CookingConverter",
  },
  description:
    "Convert cooking measurements instantly. Ingredient-specific cups to grams, tablespoons to ml, ounces to grams, and more. 100% accurate — used by 50,000+ bakers.",
  keywords: ["cups to grams", "cooking converter", "baking measurements", "grams to cups", "cooking unit converter"],
  metadataBase: new URL("https://cookingconverter.app"),
  openGraph: {
    type: "website",
    siteName: "CookingConverter",
    title: "CookingConverter — Accurate Cooking Unit Converter",
    description: "Ingredient-specific cooking conversions. Cups to grams, tablespoons to ml, and more.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Navbar />
        <main style={{ minHeight: "60vh" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
