import { getBlogPosts } from "@/lib/data";
import BlogList, { BlogSkeleton } from "./BlogList";
import { Suspense } from "react";
import { Metadata } from "next";
import { Header } from "@/components/Header";
import Link from 'next/link';
import Image from 'next/image';
import { cache } from 'react';
import { createBaseMetadata, createOrganizationStructuredData, getAbsoluteUrl } from '@/lib/metadata';

// Type definitions
type BlogPost = {
  id: string;
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  coverImage?: {
    url: string;
    alt?: string;
  };
  category?: string;
};

const blogPosts = await getBlogPosts("All");

export const metadata: Metadata = {
  ...createBaseMetadata({
    title: 'Blog | Next.js Demo',
    description: 'Read our latest articles and updates',
    path: '/blog',
    imageUrl: 'https://picsum.photos/seed/blog-cover/1200/630',
  }),
  other: {
    'application/ld+json': JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Blog | Next.js Demo',
      description: 'Read our latest articles and updates',
      url: getAbsoluteUrl('/blog'),
      isPartOf: createOrganizationStructuredData({
        name: 'Design Journal',
        url: getAbsoluteUrl('/'),
        logoUrl: '/images/logo.png',
        description: 'Design Journal - Insights on Minimalist Design'
      })
    })
  }
};

const getBlogPostsData = cache(async (): Promise<BlogPost[]> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return Array.from({ length: 6 }, (_, i) => ({
      id: `${i + 1}`,
      slug: `blog-post-${i + 1}`,
      title: `Blog Post ${i + 1}`,
      description: `This is a description for blog post ${i + 1}. It demonstrates Next.js features.`,
      publishedAt: new Date(Date.now() - i * 86400000).toISOString(),
      coverImage: {
        url: `https://picsum.photos/seed/blog-${i + 1}/800/450`,
        alt: `Cover image for Blog Post ${i + 1}`
      },
      category: ['Technology', 'Design', 'Development', 'Business', 'Tutorial'][i % 5]
    }));
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
});

function BlogPostsLoading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <div 
          key={index} 
          className="bg-gray-100 rounded-lg overflow-hidden animate-pulse"
          style={{ height: '400px' }}
        >
          <div className="w-full h-48 bg-gray-200" />
          <div className="p-4 space-y-4">
            <div className="h-6 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-1/2" />
            <div className="h-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
          </div>
        </div>
      ))}
    </div>
  );
}

async function BlogPostsList() {
  const posts = await getBlogPostsData();
  
  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl font-medium">No blog posts found</h3>
        <p className="text-gray-500 mt-2">Please check back later for new content.</p>
      </div>
    );
  }
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <Link 
          key={post.id} 
          href={`/blog/${post.slug}`} 
          className="group flex flex-col h-full bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition duration-300"
        >
          {post.coverImage && (
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src={post.coverImage.url}
                alt={post.coverImage.alt || post.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
          )}
          <div className="flex flex-col flex-grow p-4">
            {post.category && (
              <span className="text-xs text-blue-600 mb-2">{post.category}</span>
            )}
            <h2 className="text-xl font-semibold mb-2 group-hover:text-blue-600 transition">{post.title}</h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 flex-grow">{post.description}</p>
            <div className="mt-auto">
              <time dateTime={post.publishedAt} className="text-xs text-gray-500 dark:text-gray-400">
                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </time>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

function CategoryFilter({ categories }: { categories: string[] }) {
  return (
    <div className="mb-8">
      <h3 className="font-medium mb-2">Filter by Category</h3>
      <div className="flex flex-wrap gap-2">
        <Link href="/blog" className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm">
          All
        </Link>
        {categories.map(category => (
          <Link 
            key={category}
            href={`/blog/category/${category.toLowerCase()}`}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm transition"
          >
            {category}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default async function Blog() {
  const posts = await blogPosts;
  const categories = [...new Set(posts.map((post) => post.category))];

  return (
    <>
      <Header
        title="Design Journal"
        description={`Exploring ${categories.join(
          ", "
        )} through the lens of minimalism and functionality. Discover our insights on design, technology, and user experience.`}
      />

      <main className="max-w-7xl mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Blog</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest articles, tutorials, and insights from our team
          </p>
        </header>
        
        <CategoryFilter categories={categories} />
        
        <Suspense fallback={<BlogPostsLoading />}>
          <BlogPostsList />
        </Suspense>
        
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-semibold mb-6">Subscribe to Our Newsletter</h2>
          <form className="max-w-md mx-auto">
            <div className="flex">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-grow px-4 py-3 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white font-medium rounded-r-lg hover:bg-blue-700 transition"
              >
                Subscribe
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
