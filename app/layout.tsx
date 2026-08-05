import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const _manrope = Manrope({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ALNAQEEB FOR EXCHANGE & TRANSFER | Money Exchange & Secure Transfers",
  description:
    "ALNAQEEB FOR EXCHANGE & TRANSFER provides secure currency exchange, domestic and international money transfers, and a trusted mobile app for managing your transactions.",
  generator: "v0.app",
  keywords: [
    "money exchange",
    "currency exchange",
    "international money transfer",
    "ALNAQEEB",
    "exchange and transfer",
    "secure money transfer",
  ],
  openGraph: {
    title: "ALNAQEEB FOR EXCHANGE & TRANSFER",
    description:
      "Reliable money exchange and secure money transfers, backed by a licensed exchange company and a modern mobile app.",
    type: "website",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#1E40AF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
