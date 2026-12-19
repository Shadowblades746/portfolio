import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Emad Riyaz Ahamed",
  description:
    "Computer Science (AI) student at the University of Sheffield, on placement at Jaguar Land Rover.",
  openGraph: {
    title: "Emad Riyaz Ahamed",
    description:
      "Computer Science (AI) student at the University of Sheffield, on placement at Jaguar Land Rover.",
    url: "https://emadriyaz.com",
    siteName: "Emad Riyaz Ahamed",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}