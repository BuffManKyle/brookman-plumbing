import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "@/styles/globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyCallBar } from "@/components/layout/StickyCallBar";
import { SkipNav } from "@/components/layout/SkipNav";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://brookmanplumbing.com"),
  title: {
    default: "Brookman Plumbing — Master Plumber in Anne Arundel County, MD",
    template: "%s | Brookman Plumbing",
  },
  description:
    "Robbie Brookman is Anne Arundel County's owner-operated master plumber. 30+ years experience. Serving Edgewater, Annapolis, Severna Park & 15+ more cities. Call for a free estimate.",
  keywords: [
    "plumber Anne Arundel County",
    "master plumber Maryland",
    "plumbing Edgewater MD",
    "plumbing Annapolis MD",
    "Brookman Plumbing",
    "Robbie Brookman",
    "emergency plumber Maryland",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Brookman Plumbing",
    title: "Brookman Plumbing — Master Plumber in Anne Arundel County, MD",
    description:
      "Owner-operated plumbing since 1994. When you call Brookman, Robbie answers — and Robbie shows up.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${dmSans.variable}`}>
      <body>
        <SkipNav />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <StickyCallBar />
      </body>
    </html>
  );
}
