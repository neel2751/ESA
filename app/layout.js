import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "European Skill Academy",
  description: "Unlock your potential with our expert-led courses",
  openGraph: {
    title: "European Skill Academy",
    description: "Unlock your potential with our expert-led courses",
    url: "https://european-skill-academy.vercel.app",
    siteName: "European Skill Academy",
    images: [
      {
        url: "https://european-skill-academy.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "European Skill Academy OG Image",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
