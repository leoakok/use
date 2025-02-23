import type { Metadata } from "next";

interface GenerateMetadataOptions {
  title: string;
  description: string;
  image?: {
    url?: string;
    width?: number;
    height?: number;
    alt?: string;
  };
  noindex?: boolean;
  alternates?: {
    canonical?: string;
    languages?: Record<string, string>;
  };
  keywords?: string[];
}

export function generateMetadata({
  title,
  description,
  image,
  noindex = false,
  alternates,
  keywords = [],
}: GenerateMetadataOptions): Metadata {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  
  // Default image if none provided
  const defaultImage = {
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-default.jpg`,
    width: 1200,
    height: 630,
    alt: title,
  };

  // Merge provided image with defaults
  const ogImage = {
    ...defaultImage,
    ...image,
  };

  // Base keywords that should be included in all pages
  const baseKeywords = [
    "digital design agency",
    "web development",
    "UI/UX design",
    "minimalist design",
    "digital strategy",
  ];

  return {
    title: {
      absolute: `${title} | UseEfficiently`,
      template: "%s | UseEfficiently",
    },
    description,
    keywords: [...baseKeywords, ...keywords],
    openGraph: {
      type: "website",
      locale: "en_US",
      url: baseUrl,
      siteName: "UseEfficiently",
      title,
      description,
      images: [
        {
          url: ogImage.url,
          width: ogImage.width,
          height: ogImage.height,
          alt: ogImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@useefficiently",
      creator: "@useefficiently",
      title,
      description,
      images: [
        {
          url: ogImage.url,
          alt: ogImage.alt,
        },
      ],
    },
  };
} 