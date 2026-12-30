import type { Metadata } from "next";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", weight: ["600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jbMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono", weight: ["500", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "NepYub Store — Nepal's Online Marketplace",
    template: "%s | NepYub Store",
  },
  description:
    "Shop electronics, mobiles, fashion, groceries and more with fast delivery across Nepal. Pay by eSewa, Khalti, Fonepay, bank transfer, or cash on delivery.",
  keywords: [
    "NepYub",
    "online shopping Nepal",
    "eSewa",
    "Khalti",
    "Nepal ecommerce",
    "buy online Nepal",
  ],
  openGraph: {
    title: "NepYub Store — Nepal's Online Marketplace",
    description: "Shop electronics, mobiles, fashion, groceries and more with fast delivery across Nepal.",
    siteName: "NepYub Store",
    locale: "en_NP",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} ${jbMono.variable}`}>
      <body>
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
