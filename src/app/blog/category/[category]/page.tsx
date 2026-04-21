import { Suspense } from 'react';
import { Metadata, ResolvingMetadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { createBaseMetadata, getAbsoluteUrl } from '@/lib/metadata';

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

type Props = {
  params: { category: string };
};

// Generate metadata using params
export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { category } = params;
  const decodedCategory = decodeURIComponent(category);
  const formattedCategory = decodedCategory.charAt(0).toUpperCase() + decodedCategory.slice(1);
  
  // Use our utility to create base metadata
  return createBaseMetadata({
    title: `${formattedCategory} Articles | Blog`,
    description: `Browse our collection of articles about ${formattedCategory.toLowerCase()}`,
    path: `/blog/category/${category}`,
    imageUrl: `https://picsum.photos/seed/category-${decodedCategory}/1200/630`,
  });
}

// Use Next.js' built-in caching capability with category filtering
const getBlogPostsByCategory = cache(async (category: string): Promise<BlogPost[]> => {
  try {
    // In a real application, this would fetch from your API or CMS
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Return mock data filtered by category
    const allPosts = Array.from({ length: 10 }, (_, i) => ({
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
    
    // Convert to lowercase for case-insensitive comparison
    const lowercaseCategory = category.toLowerCase();
    
    return allPosts.filter(post => post.category?.toLowerCase() === lowercaseCategory);
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
});

// Available categories for validation
const VALID_CATEGORIES = ['technology', 'design', 'development', 'business', 'tutorial'];

// Loading component for Suspense
function CategoryPostsLoading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 3 }).map((_, index) => (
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

// Blog post list component with category filter
async function CategoryPostsList({ category }: { category: string }) {
  // Use the cached data fetching function with category filter
  const posts = await getBlogPostsByCategory(category);
  
  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl font-medium">No articles found</h3>
        <p className="text-gray-500 mt-2">We don't have any articles in this category yet.</p>
        <Link 
          href="/blog" 
          className="inline-block mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          View All Articles
        </Link>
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

// Main page component
export default function CategoryPage({ params }: Props) {
  const { category } = params;
  const decodedCategory = decodeURIComponent(category);
  
  // Validate category - demonstrate handling invalid params
  if (!VALID_CATEGORIES.includes(decodedCategory.toLowerCase())) {
    notFound();
  }
  
  const formattedCategory = decodedCategory.charAt(0).toUpperCase() + decodedCategory.slice(1);
  
  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <header className="mb-12">
        <div className="mb-6">
          <Link 
            href="/blog"
            className="text-blue-600 hover:text-blue-800 flex items-center gap-2 mb-4"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to all articles
          </Link>
          <h1 className="text-4xl font-bold">{formattedCategory} Articles</h1>
          <p className="text-xl text-gray-600 mt-2">
            Browse our collection of articles about {formattedCategory.toLowerCase()}
          </p>
        </div>
        
        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {VALID_CATEGORIES.map(cat => {
            const formattedCat = cat.charAt(0).toUpperCase() + cat.slice(1);
            const isActive = cat === decodedCategory.toLowerCase();
            
            return (
              <Link 
                key={cat}
                href={`/blog/category/${cat}`}
                className={`px-4 py-2 rounded-full text-sm transition ${
                  isActive 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                {formattedCat}
              </Link>
            );
          })}
        </div>
      </header>
      
      {/* Use Suspense for a better loading experience */}
      <Suspense fallback={<CategoryPostsLoading />}>
        <CategoryPostsList category={decodedCategory.toLowerCase()} />
      </Suspense>
    </main>
  );
} 