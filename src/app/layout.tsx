import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { CookieConsent } from "@/components/CookieConsent";
import { SchemaOrg } from "@/components/SchemaOrg";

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
  applicationName: "UseEfficiently",
  authors: [{ name: "UseEfficiently Team" }],
  generator: "Next.js",
  keywords: ["design", "development", "minimalist", "digital experiences", "web design", "UX/UI"],
  referrer: "origin-when-cross-origin",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" }
  ],
  colorScheme: "dark light",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  creator: "UseEfficiently",
  publisher: "UseEfficiently",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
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
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_BASE_URL,
  },
  icons: {
    icon: [
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' }
    ],
    apple: [
      { url: '/favicon/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/favicon/safari-pinned-tab.svg',
        color: '#2B2B2B'
      }
    ]
  },
  manifest: '/manifest.json',
  verification: {
    google: 'your-google-site-verification',
    other: {
      'bing': 'your-bing-verification',
      'yandex': 'your-yandex-verification'
    }
  }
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
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon/favicon-16x16.png" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="mask-icon" href="/favicon/safari-pinned-tab.svg" color="#2B2B2B" />
        <meta name="msapplication-TileColor" content="#2B2B2B" />
        <meta name="theme-color" content="#FAFAFA" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#121212" media="(prefers-color-scheme: dark)" />
      </head>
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
