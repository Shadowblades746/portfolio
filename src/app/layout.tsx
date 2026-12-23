import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Geist,
  Geist_Mono,
  Archivo_Black,
  Caveat,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const archivo = Archivo_Black({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: "400",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const description =
  "Computer Science (AI) student at the University of Sheffield, on placement at Jaguar Land Rover. Python, machine learning and robotics.";

export const metadata: Metadata = {
  metadataBase: new URL("https://emadriyaz.com"),
  title: "Emad Riyaz Ahamed | Software Engineering & ML",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Emad Riyaz Ahamed",
    description,
    url: "https://emadriyaz.com",
    siteName: "Emad Riyaz Ahamed",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Emad Riyaz Ahamed",
  url: "https://emadriyaz.com",
  jobTitle: "Software Engineering Placement Student",
  worksFor: { "@type": "Organization", name: "Jaguar Land Rover" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "The University of Sheffield",
  },
  sameAs: [
    "https://github.com/Shadowblades746",
    "https://www.linkedin.com/in/emad-riyaz/",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${archivo.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}