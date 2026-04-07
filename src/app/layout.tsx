import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "@/providers/providers";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: "Kasaysayan ng Pilipinas (1521–1946) | Interactive Philippine History",
  description:
    "Explore the history of the Philippines from 1521 to 1946 through an interactive documentation by Jommel P. Tactaquin, Head of Research and Documentation, Philippine Veterans Affairs Office. Discover key events, colonial periods, and the path to independence.",
  keywords: [
    "Kasaysayan ng Pilipinas",
    "Philippine history 1521-1946",
    "Philippine independence",
    "Spanish colonization Philippines",
    "American period Philippines",
    "World War 2 Philippines",
    "Philippine historical timeline",
    "PVAO history",
    "interactive Philippine history",
  ],
  authors: [{ name: "Jommel P. Tactaquin" }],
  openGraph: {
    title: "Kasaysayan ng Pilipinas (1521–1946)",
    description:
      "An interactive historical documentation covering the Philippines from Spanish colonization to independence.",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.className} antialiased`}>{children}</body>
    </html>
  );
}
