import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import BrandRequestProvider from "@/components/BrandRequestProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MyFann | Influencer Marketing Agency",
  description: "Amplify your brand with creators who convert. Data-driven influencer partnerships that drive real results—from awareness to conversion.",
  keywords: "influencer marketing, creator partnerships, brand amplification, social media marketing, ROI-driven campaigns",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${fraunces.variable} antialiased`}
      >
        <BrandRequestProvider>{children}</BrandRequestProvider>
      </body>
    </html>
  );
}
