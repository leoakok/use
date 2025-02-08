import { NextResponse } from 'next/server';
import { getSiteConfig } from '@/lib/airtable';

export async function GET() {
  const siteConfig = await getSiteConfig();

  const manifest = {
    name: siteConfig?.siteName || 'UseEfficiently | Digital Design & Development',
    short_name: 'UseEfficiently',
    description: siteConfig?.siteDescription || 'We create meaningful digital experiences through minimalist design principles.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAFAFA',
    theme_color: '#2B2B2B',
    icons: [
      {
        src: '/favicon/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/favicon/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    related_applications: [],
    prefer_related_applications: false,
    shortcuts: [
      {
        name: 'View Portfolio',
        url: '/portfolio',
        description: 'Browse our latest work',
      },
      {
        name: 'Our Services',
        url: '/services',
        description: 'Explore our services',
      },
      {
        name: 'Contact Us',
        url: '/contact',
        description: 'Get in touch',
      },
    ],
  };

  return new NextResponse(JSON.stringify(manifest, null, 2), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
} 