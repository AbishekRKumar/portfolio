import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://abishek-portfolio.vercel.app";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abishek Rathnakumar | Chemistry Undergraduate & Researcher",
  description:
    "Portfolio showcasing Abishek Rathnakumar’s chemistry degree, research, marine studies, workshops, memberships, and certifications.",
  keywords: [
    "Abishek Rathnakumar",
    "Chemistry undergraduate",
    "Open University of Sri Lanka",
    "Marine research",
    "Environmental chemistry",
    "SETAC",
  ],
  openGraph: {
    title: "Abishek Rathnakumar | Chemistry Undergraduate & Researcher",
    description:
      "Highlights from Abishek’s chemistry degree, research experience, science volunteering, and professional memberships.",
    url: siteUrl,
    siteName: "Abishek Rathnakumar Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abishek Rathnakumar | Chemistry Undergraduate & Researcher",
    description:
      "Research-focused portfolio featuring chemistry training, marine studies, and science outreach.",
    site: "@vercel",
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
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-50 text-slate-900 antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
