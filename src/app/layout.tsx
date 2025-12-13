import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Auth0Provider } from "@auth0/nextjs-auth0/client";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "bytePrepMe - DSA Micro-Learning",
    template: "%s | bytePrep",
  },
  description:
    "Learn Data Structures & Algorithms in byte-sized screens. Master DSA patterns, algorithms, and coding interview questions with concise, mobile-first lessons.",
  keywords: [
    "DSA",
    "Data Structures",
    "Algorithms",
    "Coding Interview",
    "LeetCode",
    "FAANG",
    "Programming",
    "JavaScript",
    "TypeScript",
    "Algorithm Patterns",
    "Two Sum",
    "Sliding Window",
    "Binary Search",
    "Dynamic Programming",
  ],
  authors: [{ name: "Abhishek Deb" }],
  creator: "Abhishek Deb",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://byteprep.dev",
    siteName: "bytePrep",
    title: "bytePrep - DSA Micro-Learning",
    description:
      "Learn Data Structures & Algorithms in byte-sized screens. Master DSA patterns, algorithms, and coding interview questions.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "bytePrep - DSA Micro-Learning",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "bytePrep - DSA Micro-Learning",
    description:
      "Learn Data Structures & Algorithms in byte-sized screens. Master DSA patterns and coding interview questions.",
    creator: "@byteprep",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your verification codes here when available
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <div className="flex-1">
          <Auth0Provider>{children}</Auth0Provider>
          <Footer />
        </div>
      </body>
    </html>
  );
}
