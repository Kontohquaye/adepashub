import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { SanityLive } from "@/sanity/lib/live";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
// import Navbar from "@/components/Navbar";

const bricolage_Grotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: "Adepa's Hub",
  description: "Find the products you want here",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage_Grotesque.variable}  h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
        <SanityLive />
      </body>
    </html>
  );
}
