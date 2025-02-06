'use client';

interface SchemaOrgProps {
  type: 'Organization' | 'WebSite' | 'Article' | 'Person' | 'Service' | 'BreadcrumbList';
  data: Record<string, any>;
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