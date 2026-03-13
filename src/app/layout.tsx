import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aura | Immersive Virtual Tours & Spatial Technology",
  description: "Premium creative agency specializing in 360° immersive virtual tours using Matterport technology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased bg-black text-white selection:bg-accent-cyan/30 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
