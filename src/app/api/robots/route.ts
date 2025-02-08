import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://useefficiently.com';

  const robotsTxt = `# Allow all web crawlers
User-agent: *

# Allow access to all public content
Allow: /
Allow: /blog/
Allow: /portfolio/
Allow: /services/
Allow: /about/
Allow: /contact/
Allow: /team/
Allow: /careers/
Allow: /privacy/
Allow: /terms/

# Disallow crawling of private routes and API endpoints
Disallow: /api/*
Disallow: /_next/*
Disallow: /admin/*
Disallow: /dashboard/*
Disallow: /*.json$
Disallow: /*?*
Disallow: /search

# Crawl-delay directive for rate limiting
Crawl-delay: 1

# Sitemap locations
Sitemap: ${baseUrl}/sitemap.xml
Sitemap: ${baseUrl}/api/sitemap/blog
Sitemap: ${baseUrl}/api/sitemap/portfolio
Sitemap: ${baseUrl}/api/sitemap/services

# Special rules for specific bots
User-agent: GPTBot
Disallow: /

User-agent: ChatGPT-User
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: anthropic-ai
Disallow: /`.trim();

  return new NextResponse(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
} 