import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RxLogix — Enterprise AI for Drug Safety",
  description:
    "One pharmacovigilance platform from case intake to regulatory submission. AI-ranked signals, traceable compliance, on-time submissions — in hours, not weeks.",
  applicationName: "RxLogix",
  keywords: [
    "pharmacovigilance",
    "drug safety",
    "signal detection",
    "case intake",
    "regulatory compliance",
    "AI",
  ],
};

export const viewport: Viewport = {
  themeColor: "#070B12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
