# Minimalistic Agency Website

A modern, SEO-optimized Next.js website with best practices for performance, accessibility, and search engine optimization.

## Features

- **App Router Architecture**: Built with Next.js 14+ using the App Router for improved routing and layouts
- **SEO Optimization**: Comprehensive metadata implementation with structured data (JSON-LD)
- **Dynamic Routing**: Blog posts with dynamic routes and optimized metadata
- **Image Optimization**: Next.js Image component for optimal loading and display
- **Server-Side Rendering**: Leveraging Next.js SSR capabilities for improved performance
- **Responsive Design**: Mobile-first approach with a clean, minimalist aesthetic
- **Metadata Best Practices**: Reusable metadata utilities for consistent SEO across all pages
- **TypeScript**: Type-safe code throughout the application
- **On-Demand Revalidation**: Path-based revalidation API for content updates

## Metadata Implementation

This project demonstrates best practices for metadata implementation in Next.js, including:

- Dynamic metadata generation based on page content
- Structured data (JSON-LD) for rich search results
- OpenGraph and Twitter card support
- Canonical URL management
- Reusable metadata utilities for consistency

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
├── app/               # App Router pages and layouts
│   ├── blog/          # Blog section with dynamic routing
│   └── ...            # Other app sections
├── components/        # Reusable UI components
├── lib/               # Utility functions and data fetching
│   ├── data.ts        # Data fetching functions
│   ├── metadata.ts    # Metadata utility functions
│   └── ...            # Other utilities
└── hooks/             # Custom React hooks
```

## Metadata Utilities

The project includes a comprehensive set of metadata utilities in `src/lib/metadata.ts`:

- `getAbsoluteUrl()`: Generates absolute URLs from relative paths
- `createBaseMetadata()`: Creates a base metadata object with shared values
- `createArticleStructuredData()`: Generates JSON-LD structured data for articles
- `createOrganizationStructuredData()`: Generates JSON-LD structured data for organizations
- `createArticleOpenGraph()`: Creates OpenGraph metadata for articles

## On-Demand Revalidation

This project implements path-based on-demand revalidation using Next.js's `revalidatePath` function, allowing you to refresh cached content when needed:

```
POST /api/revalidate
Body: { "path": "/blog", "token": "your-secret-token" }
```

The API route provides a secure way to trigger revalidation for specific paths:

- Authenticated with a secret token
- Supports any path in the application
- No need to manage revalidation tags or cache keys
- Perfect for webhook integration with headless CMS systems

To use it, simply send a POST request to the revalidation endpoint with the path you want to refresh.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
