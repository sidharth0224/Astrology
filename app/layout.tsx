import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import ToasterProvider from "@/components/providers/toaster-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "CosmicAI — AI-Powered Astrology",
  description:
    "Unlock your destiny with AI-powered astrology readings, personalized Kundali, and cosmic insights.",
  keywords: ["astrology", "AI", "kundali", "horoscope", "zodiac", "cosmic"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          inter.variable,
          "font-sans antialiased min-h-screen gradient-cosmic"
        )}
      >
        {children}
        <ToasterProvider />
      </body>
    </html>
  );
}
