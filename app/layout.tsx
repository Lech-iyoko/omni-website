import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Alechenu Iyoko — AI Systems Design",
  description:
    "AI architecture, multi-agent systems, and intelligent product design — from first principles to production.",
  openGraph: {
    title: "Alechenu Iyoko — AI Systems Design",
    description:
      "AI architecture, multi-agent systems, and intelligent product design — from first principles to production.",
    url: "https://omniintelligence.uk",
    siteName: "Omni Intelligence",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
