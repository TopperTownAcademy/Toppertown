import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/NavBar";
import ChristmasPopupModal from "@/components/ChristmasPopupModal";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Topper Town Academy | Fall in Love with Learning",
  description: "Chennai's Premier Learning Academy offering 7 comprehensive courses for toddlers to adults. Enroll today!",
  keywords: "Topper Town Academy, Kids Learning, Phonics, Tuition Chennai, Spoken English, Christmas Competitions 2026",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-mint-50">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <ChristmasPopupModal />
        <Footer />
      </body>
    </html>
  );
}
