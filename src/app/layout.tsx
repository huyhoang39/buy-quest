import type { Metadata } from "next";
import { PurchaseStoreHydration } from "@/components/providers/purchase-store-hydration";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "BuyQuest",
  description: "Track your purchases and manage your money.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <PurchaseStoreHydration />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
