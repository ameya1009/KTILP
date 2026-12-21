import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KTILP | Premium Courses & Masterclasses",
  description: "Master Your Craft. Elevate Your Career. Premium masterclasses on software, soft skills, and productivity.",
  openGraph: {
    title: "KTILP | Premium Courses & Masterclasses",
    description: "Master Your Craft. Elevate Your Career. Premium masterclasses on software, soft skills, and productivity.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col selection:bg-neon-cyan/30 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[--color-brand-blue] focus:text-white focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
