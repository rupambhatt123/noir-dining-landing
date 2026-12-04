import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import rawData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: websiteData.common.siteName,
  description: websiteData.categories.Restaurant.sections.Banner.variants.NoirBanner1.subtitle,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="bg-[#070707] text-[#181818] font-sans antialiased overflow-x-hidden selection:bg-[#C5A059] selection:text-black">
        <div className="max-w-[1440px] mx-auto bg-[#FAF6EE] min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}