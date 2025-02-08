'use client';

type SchemaType = 
  | 'Organization' 
  | 'WebSite' 
  | 'Article' 
  | 'Person' 
  | 'Service' 
  | 'BreadcrumbList' 
  | 'BlogPosting' 
  | 'Product' 
  | 'FAQPage' 
  | 'ImageObject'
  | 'LocalBusiness'
  | 'Question'
  | 'Answer'
  | 'Review'
  | 'Rating'
  | 'ListItem'
  | 'WebPage'
  | 'Place'
  | 'Offer';

interface BaseSchema {
  '@context'?: string;
  '@type': SchemaType;
  '@id'?: string;
  name?: string;
  description?: string;
  url?: string;
  image?: string | { '@type': SchemaType; url: string };
}

interface OrganizationSchema extends BaseSchema {
  '@type': 'Organization' | 'LocalBusiness';
  logo?: string | { '@type': SchemaType; url: string };
  address?: {
    '@type': 'PostalAddress';
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  contactPoint?: Array<{
    '@type': 'ContactPoint';
    telephone: string;
    contactType: string;
    email?: string;
    areaServed?: string | string[];
  }>;
  sameAs?: string[];
}

interface ArticleSchema extends BaseSchema {
  '@type': 'Article' | 'BlogPosting';
  headline: string;
  datePublished: string;
  dateModified?: string;
  author: {
    '@type': SchemaType;
    name: string;
    jobTitle?: string;
    image?: string;
  };
  publisher: {
    '@type': SchemaType;
    name: string;
    logo: {
      '@type': SchemaType;
      url: string;
    };
  };
  mainEntityOfPage: {
    '@type': SchemaType;
    '@id': string;
  };
}

interface ProductSchema extends BaseSchema {
  '@type': 'Product';
  brand?: {
    '@type': SchemaType;
    name: string;
  };
  category?: string;
  offers?: {
    '@type': SchemaType;
    availability: string;
    price?: string;
    priceCurrency?: string;
  };
  review?: {
    '@type': SchemaType;
    reviewRating: {
      '@type': SchemaType;
      ratingValue: string;
      bestRating: string;
    };
    author: {
      '@type': SchemaType;
      name: string;
    };
    reviewBody: string;
  };
}

interface ServiceSchema extends BaseSchema {
  '@type': 'Service';
  provider: {
    '@type': SchemaType;
    name: string;
    image?: string;
  };
  serviceType?: string;
  areaServed?: {
    '@type': SchemaType;
    name: string;
  };
  offers?: {
    '@type': SchemaType;
    availability: string;
  };
}

interface BreadcrumbSchema extends BaseSchema {
  '@type': 'BreadcrumbList';
  itemListElement: Array<{
    '@type': SchemaType;
    position: number;
    item: {
      '@id': string;
      name: string;
    };
  }>;
}

interface FAQSchema extends BaseSchema {
  '@type': 'FAQPage';
  mainEntity: Array<{
    '@type': SchemaType;
    name: string;
    acceptedAnswer: {
      '@type': SchemaType;
      text: string;
    };
    position?: number;
  }>;
}

type SchemaData = 
  | OrganizationSchema 
  | ArticleSchema 
  | ProductSchema 
  | ServiceSchema 
  | BreadcrumbSchema 
  | FAQSchema 
  | BaseSchema;

interface SchemaOrgProps {
  data: SchemaData;
}

export function SchemaOrg({ data }: SchemaOrgProps) {
  const schema = {
    '@context': 'https://schema.org',
    ...data,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
} 