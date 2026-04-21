import { Metadata, ResolvingMetadata } from 'next';

// Define types for OpenGraph since they're not exported from Next.js
type OpenGraphType = 'website' | 'article' | 'book' | 'profile' | 'music' | 'video';

/**
 * Generates an absolute URL from a relative path
 * 
 * @param path - The relative path to convert to an absolute URL
 * @returns The absolute URL
 */
export function getAbsoluteUrl(path: string): string {
  // Use environment variable or fallback to localhost in development
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 
    (process.env.NODE_ENV === 'development' 
      ? 'http://localhost:3000' 
      : 'https://yourdomain.com');
  
  // Remove any trailing slashes from baseUrl and leading slashes from path
  const normalizedBaseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  
  return `${normalizedBaseUrl}${normalizedPath}`;
}

/**
 * Ensures an image URL is absolute
 * 
 * @param imageUrl - The image URL to process
 * @returns The absolute image URL
 */
export function getAbsoluteImageUrl(imageUrl: string): string {
  if (!imageUrl) return '';
  return imageUrl.startsWith('http') ? imageUrl : getAbsoluteUrl(imageUrl);
}

/**
 * Creates article structured data for JSON-LD
 * 
 * @param params - Parameters for article structured data
 * @returns JSON-LD structured data object
 */
export function createArticleStructuredData({
  title,
  description,
  imageUrl,
  authorName,
  publishDate,
  modifyDate,
  url,
  publisherName = 'Design Journal',
  publisherLogoUrl = '/images/logo.png'
}: {
  title: string;
  description: string;
  imageUrl: string;
  authorName: string;
  publishDate: string;
  modifyDate?: string;
  url: string;
  publisherName?: string;
  publisherLogoUrl?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image: imageUrl,
    datePublished: publishDate,
    dateModified: modifyDate || publishDate,
    author: {
      '@type': 'Person',
      name: authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: publisherName,
      logo: {
        '@type': 'ImageObject',
        url: getAbsoluteUrl(publisherLogoUrl),
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    }
  };
}

/**
 * Creates organization structured data for JSON-LD
 * 
 * @param params - Parameters for organization structured data
 * @returns JSON-LD structured data object
 */
export function createOrganizationStructuredData({
  name,
  url,
  logoUrl,
  description,
  sameAs = []
}: {
  name: string;
  url: string;
  logoUrl: string;
  description: string;
  sameAs?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    url,
    logo: getAbsoluteUrl(logoUrl),
    description,
    sameAs
  };
}

/**
 * Creates an OpenGraph object typed for articles
 * 
 * @param params - Article metadata parameters
 * @returns OpenGraph object for an article
 */
export function createArticleOpenGraph({
  title,
  description,
  url,
  imageUrl,
  publishedTime,
  modifiedTime,
  authors = [],
  section,
  tags = []
}: {
  title: string;
  description: string;
  url: string;
  imageUrl: string;
  publishedTime: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
}) {
  const absoluteImageUrl = getAbsoluteImageUrl(imageUrl);
  
  return {
    title,
    description,
    url,
    type: 'article',
    publishedTime,
    modifiedTime,
    authors,
    section,
    tags,
    images: [
      {
        url: absoluteImageUrl,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  };
}

/**
 * Creates a base metadata object with shared values
 * 
 * @param params - Parameters for base metadata
 * @returns Base metadata object
 */
export function createBaseMetadata({
  title,
  description,
  path,
  imageUrl,
  type = 'website'
}: {
  title: string;
  description: string;
  path: string;
  imageUrl: string;
  type?: OpenGraphType;
}): Metadata {
  const url = getAbsoluteUrl(path);
  const absoluteImageUrl = getAbsoluteImageUrl(imageUrl);
  
  // Create base metadata
  const metadata: Metadata = {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type,
      images: [
        {
          url: absoluteImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteImageUrl],
    }
  };
  
  return metadata;
} 