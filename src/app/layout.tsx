import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "iisokr – Mumbai's Premier Massage Parlor Directory",
  description:
    "Discover the best massage parlors, spas, and wellness centers across Mumbai. Browse verified listings, read real reviews, and find your perfect relaxation experience.",
  keywords:
    "massage parlor Mumbai, spa Mumbai, body massage Mumbai, relaxation Mumbai, wellness center Mumbai",
  openGraph: {
    title: "iisokr – Mumbai's Premier Massage Parlor Directory",
    description: "Find the best spas and massage parlors in Mumbai",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-pink-50 font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
