import type { Metadata } from "next";
import { Geist_Mono, Inter, Space_Grotesk } from "next/font/google";
import { LenisProvider } from "@/components/animations/LenisProvider";
import { MotionWrapper } from "@/components/animations/MotionWrapper";
import { SpatialBackground } from "@/components/animations/SpatialBackground";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AETHER — Intelligence Beyond Information",
    template: "%s",
  },
  description:
    "AETHER Intelligence is an AI-powered research and intelligence platform designed to transform complex information into structured insights, reports, and actionable decisions.",
  openGraph: {
    title: "AETHER — Intelligence Beyond Information",
    description:
      "Transform complex information into clarity, insights, and intelligent decisions with AETHER Intelligence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${spaceGrotesk.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary">
        <MotionWrapper>
          <LenisProvider />
          <SpatialBackground />
          <Navbar />
          <main id="top" className="relative z-10 min-h-screen">
            {children}
          </main>
          <Footer />
        </MotionWrapper>
      </body>
    </html>
  );
}
