import { EB_Garamond, Inter } from "next/font/google";

import type { Metadata } from "next";
import { FloatingActions } from "@/components/floating-actions";
import { PurchaseStoreHydration } from "@/components/providers/purchase-store-hydration";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "BuyQuest",
  description: "Track your purchases and manage your money.",
};

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-eb-garamond",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-variable",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${ebGaramond.variable} ${inter.variable} font-sans antialiased`}
      >
        <PurchaseStoreHydration />
        {children}
        <FloatingActions />
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
