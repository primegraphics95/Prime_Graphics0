import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prime Graphics — Premium Graphic Design Agency",
  description:
    "Premium graphic design solutions for businesses that want to stand out, attract more customers, and grow faster. Logo design, post design, print design, and packaging design.",
  keywords: [
    "graphic design",
    "logo design",
    "brand identity",
    "packaging design",
    "print design",
    "social media design",
    "premium design agency",
  ],
  openGraph: {
    title: "Prime Graphics — Premium Graphic Design Agency",
    description:
      "Premium graphic design solutions for businesses that want to stand out.",
    type: "website",
    locale: "en_US",
    siteName: "Prime Graphics",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="font-[family-name:var(--font-inter)] bg-[#0D0D0D] text-white antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
