import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { CookieConsent } from "@/components/CookieConsent";
import { SchemaOrg } from "@/components/SchemaOrg";
import dynamic from 'next/dynamic';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://useefficiently.com'),
  title: {
    default: "UseEfficiently | Digital Design & Development",
    template: "%s | UseEfficiently"
  },
  description: "We create meaningful digital experiences through minimalist design principles.",
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_BASE_URL,
    siteName: 'UseEfficiently',
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-default.jpg`,
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@useefficiently',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_BASE_URL,
  },
};

const organizationSchema = {
  name: "UseEfficiently",
  url: process.env.NEXT_PUBLIC_BASE_URL,
  logo: `${process.env.NEXT_PUBLIC_BASE_URL}/images/logo.png`,
  description: "We create meaningful digital experiences through minimalist design principles.",
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'US',
  },
  sameAs: [
    'https://twitter.com/useefficiently',
    'https://linkedin.com/company/useefficiently',
    'https://instagram.com/useefficiently',
  ],
};

const websiteSchema = {
  name: "UseEfficiently",
  url: process.env.NEXT_PUBLIC_BASE_URL,
  description: "We create meaningful digital experiences through minimalist design principles.",
  publisher: {
    '@type': 'Organization',
    name: 'UseEfficiently',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <SchemaOrg type="Organization" data={organizationSchema} />
        <SchemaOrg type="WebSite" data={websiteSchema} />
        <Providers>
          <Navbar />
          <PageTransition>
            <main className="bg-background-light dark:bg-background-dark">
              <div className="container mx-auto px-8 py-32">
                <div className="max-w-4xl mx-auto">{children}</div>
              </div>
            </main>
          </PageTransition>
          <Footer />
        </Providers>
        <CookieConsent />
      </body>
    </html>
  );
}
