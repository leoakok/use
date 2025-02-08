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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "https://useefficiently.com"
  ),
  title: {
    default: "UseEfficiently | Expert Digital Design & Development",
    template: "%s | UseEfficiently",
  },
  description:
    "Award-winning digital design agency specializing in minimalist UI/UX, web development, and digital strategy. Transform your digital presence with our innovative solutions.",
  applicationName: "UseEfficiently",
  authors: [
    { name: "UseEfficiently Team", url: process.env.NEXT_PUBLIC_BASE_URL },
  ],
  generator: "Next.js",
  keywords: [
    "digital design agency",
    "web development company",
    "UI/UX design services",
    "minimalist web design",
    "digital experience design",
    "custom web development",
    "user experience optimization",
    "digital strategy consulting",
    "modern web applications",
    "responsive design agency",
    "Toronto web design",
    "Canadian design agency",
  ],
  referrer: "origin-when-cross-origin",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
  colorScheme: "dark light",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    minimumScale: 1,
    userScalable: true,
  },
  creator: "UseEfficiently",
  publisher: "UseEfficiently",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_BASE_URL,
    languages: {
      "en-US": "/en-us",
      "en-GB": "/en-gb",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_BASE_URL,
    siteName: "UseEfficiently",
    title: "UseEfficiently | Expert Digital Design & Development",
    description:
      "Award-winning digital design agency specializing in minimalist UI/UX, web development, and digital strategy. Transform your digital presence with our innovative solutions.",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-default.jpg`,
        width: 1200,
        height: 630,
        alt: "UseEfficiently - Expert Digital Design & Development Agency",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@useefficiently",
    creator: "@useefficiently",
    title: "UseEfficiently | Expert Digital Design & Development",
    description:
      "Award-winning digital design agency specializing in minimalist UI/UX, web development, and digital strategy.",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-default.jpg`,
        alt: "UseEfficiently - Expert Digital Design & Development Agency",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      {
        url: "/favicon/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/favicon/safari-pinned-tab.svg",
        color: "#2B2B2B",
      },
    ],
  },
  manifest: "/manifest.json",
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || "",
    other: {
      "msvalidate.01": process.env.BING_SITE_VERIFICATION || "",
      "yandex-verification": process.env.YANDEX_SITE_VERIFICATION || "",
    },
  },
  category: "technology",
  classification: "Business",
} as const;

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  minimumScale: 1,
  userScalable: true,
} as const;

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "UseEfficiently",
  url: process.env.NEXT_PUBLIC_BASE_URL || "",
  logo: `${process.env.NEXT_PUBLIC_BASE_URL}/images/logo.png`,
  image: `${process.env.NEXT_PUBLIC_BASE_URL}/images/logo.png`,
  description:
    "Award-winning digital design agency creating meaningful experiences through minimalist design principles.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Design Street",
    addressLocality: "Toronto",
    addressRegion: "ON",
    postalCode: "M5V 2T6",
    addressCountry: "CA",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+1-555-123-4567",
      contactType: "customer service",
      email: "hello@useefficiently.com",
      availableLanguage: ["English"],
      areaServed: ["CA", "US", "GB"],
    },
  ],
  sameAs: [
    "https://twitter.com/useefficiently",
    "https://linkedin.com/company/useefficiently",
    "https://instagram.com/useefficiently",
    "https://github.com/useefficiently",
    "https://dribbble.com/useefficiently",
    "https://behance.net/useefficiently",
  ],
  foundingDate: "2023",
  founders: [
    {
      "@type": "Person",
      name: "UseEfficiently Team",
      jobTitle: "Founder & CEO",
    },
  ],
  numberOfEmployees: {
    "@type": "QuantitativeValue",
    value: 10,
    unitText: "employees",
  },
  knowsAbout: [
    "Digital Design",
    "Web Development",
    "UI/UX Design",
    "Digital Strategy",
    "Minimalist Design",
    "User Experience",
  ],
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 43.6532,
      longitude: -79.3832,
    },
    geoRadius: "5000 km",
  },
  award: [
    {
      "@type": "Award",
      name: "Best Digital Design Agency 2023",
      description:
        "Recognized for excellence in digital design and development",
    },
  ],
} as const;

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "UseEfficiently",
  url: process.env.NEXT_PUBLIC_BASE_URL || "",
  description:
    "Award-winning digital design agency creating meaningful experiences through minimalist design principles.",
  publisher: {
    "@type": "Organization",
    name: "UseEfficiently",
    logo: `${process.env.NEXT_PUBLIC_BASE_URL}/images/logo.png`,
  },
  potentialAction: [
    {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${process.env.NEXT_PUBLIC_BASE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    {
      "@type": "ViewAction",
      target: [
        {
          "@type": "EntryPoint",
          urlTemplate: `${process.env.NEXT_PUBLIC_BASE_URL}/portfolio`,
          name: "View Our Portfolio",
        },
      ],
    },
    {
      "@type": "CommunicateAction",
      target: [
        {
          "@type": "EntryPoint",
          urlTemplate: `${process.env.NEXT_PUBLIC_BASE_URL}/contact`,
          name: "Contact Us",
        },
      ],
    },
  ],
  sameAs: [
    "https://twitter.com/useefficiently",
    "https://linkedin.com/company/useefficiently",
    "https://instagram.com/useefficiently",
    "https://github.com/useefficiently",
  ],
  inLanguage: ["en-US", "en-GB"],
  copyrightYear: "2023",
  isAccessibleForFree: true,
  isFamilyFriendly: true,
} as const;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/favicon/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon/favicon-16x16.png"
        />
        <link rel="manifest" href="/manifest.json" />
        <link
          rel="mask-icon"
          href="/favicon/safari-pinned-tab.svg"
          color="#2B2B2B"
        />
        <meta name="msapplication-TileColor" content="#2B2B2B" />
        <meta
          name="theme-color"
          content="#FAFAFA"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#121212"
          media="(prefers-color-scheme: dark)"
        />

        {/* Hreflang tags */}
        <link
          rel="alternate"
          hrefLang="en-us"
          href={`${process.env.NEXT_PUBLIC_BASE_URL}/en-us`}
        />
        <link
          rel="alternate"
          hrefLang="en-gb"
          href={`${process.env.NEXT_PUBLIC_BASE_URL}/en-gb`}
        />
        <link
          rel="alternate"
          hrefLang="x-default"
          href={process.env.NEXT_PUBLIC_BASE_URL}
        />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Analytics */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <SchemaOrg data={organizationSchema} />
        <SchemaOrg data={websiteSchema} />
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
