import type { Metadata } from "next";
import { FloatingActions } from "@/components/floating-actions";
import { PurchaseStoreHydration } from "@/components/providers/purchase-store-hydration";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";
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
      <body className="">
        <ThemeProvider>
          <PurchaseStoreHydration />
          {children}
          <FloatingActions />
          <Toaster position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
