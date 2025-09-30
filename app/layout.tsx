import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PriceCompare API - Global Price Comparison API",
  description: "GTIN-based price comparison API aggregating data from Amazon, eBay, and major e-commerce platforms",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}