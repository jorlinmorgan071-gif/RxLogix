import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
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

const SITE_URL = "https://rxlogix.example.com"; // [TODO: replace with the final deployed domain]

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RxLogix — Enterprise AI for Drug Safety",
    template: "%s",
  },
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
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "RxLogix",
    title: "RxLogix — Enterprise AI for Drug Safety",
    description:
      "One pharmacovigilance platform from case intake to regulatory submission — signals surfaced in hours, not weeks.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "RxLogix — Enterprise AI for Drug Safety",
    description:
      "One pharmacovigilance platform from case intake to regulatory submission — signals surfaced in hours, not weeks.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "RxLogix Corporation",
  url: "https://rxlogix.com",
  email: "info@rxlogix.com",
  description:
    "Enterprise pharmacovigilance and drug safety software platform.",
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
      <body className="font-sans antialiased">
        <SmoothScroll>{children}</SmoothScroll>
        <script
          type="application/ld+json"
          // Static, first-party JSON-LD — no external request.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
