import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";

import Providers from "@/store/Providers";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", weight: ["600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "সেবা মার্কেটপ্লেস | Service Marketplace",
  description: "একটি Multi-Vendor Service Marketplace Platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body className={`${sora.variable} ${inter.variable} font-body`}>
        <Providers>
          {children}
          <Toaster position="top-center" />
        </Providers>
      </body>
    </html>
  );
}
