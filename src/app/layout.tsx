/* eslint-disable @next/next/no-page-custom-font -- root layout head applies to all routes in the App Router */
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shyam Vithlani — GenAI Creative Director",
  description:
    "Generative AI Video Creator & Cinematographer with 7+ years of experience crafting cinematic AI-powered visual experiences. Portfolio of Shyam Vithlani, GenAI Creative Director.",
  keywords: [
    "Shyam Vithlani",
    "Generative AI Video Creator",
    "GenAI Creative Director",
    "Cinematographer",
    "Kling AI",
    "Midjourney",
    "AI Filmmaking",
    "Portfolio",
  ],
  authors: [{ name: "Shyam Vithlani" }],
  openGraph: {
    title: "Shyam Vithlani — GenAI Creative Director",
    description: "Crafting cinematic AI-powered visual experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#111111]">
        {children}
      </body>
    </html>
  );
}
