import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/portfolio/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yohannes Gebre | Full-Stack MERN & Next.js Developer",
  description:
    "Portfolio of Yohannes Gebre — Full-Stack MERN & Next.js Developer specializing in production-ready multi-tenant systems, high-performance landing pages, and hardware integrations.",
  keywords: [
    "Yohannes Gebre",
    "Full-Stack Developer",
    "MERN",
    "Next.js",
    "React",
    "Node.js",
    "MongoDB",
    "Portfolio",
  ],
  authors: [{ name: "Yohannes Gebre" }],
  openGraph: {
    title: "Yohannes Gebre | Full-Stack MERN & Next.js Developer",
    description:
      "Building scalable enterprise applications and high-conversion client web apps.",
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}