'use client';

type SchemaType = 'Organization' | 'WebSite' | 'Article' | 'Person' | 'Service' | 'BreadcrumbList';

interface SchemaData {
  '@context'?: string;
  '@type'?: SchemaType;
  name?: string;
  url?: string;
  description?: string;
  logo?: string;
  image?: string;
  [key: string]: unknown;
}

interface SchemaOrgProps {
  type: SchemaType;
  data: SchemaData;
}

export function SchemaOrg({ type, data }: SchemaOrgProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
} 