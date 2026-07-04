import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Indra Karoseri - Solusi Transportasi Terpercaya",
  description:
    "Indra Karoseri menghadirkan layanan karoseri bus, truk, dan kendaraan khusus berkualitas tinggi dengan pengerjaan presisi dan material terbaik.",
  keywords: [
    "karoseri",
    "bus",
    "truk",
    "karoseri bus",
    "karoseri truk",
    "karoseri jakarta",
    "indra karoseri",
    "body bus",
    "modifikasi kendaraan",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-accent">
        {children}
      </body>
    </html>
  );
}
