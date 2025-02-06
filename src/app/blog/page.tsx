import { getAllBlogPosts } from "@/lib/data";
import BlogList, { BlogSkeleton } from "./BlogList";
import { Suspense } from "react";
import { Metadata } from "next";

export const revalidate = 86400; // Revalidate every 24 hours

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getAllBlogPosts();
  const postCount = posts.length;
  const categories = [...new Set(posts.map(post => post.category))];
  const latestPost = posts[0]; // Posts are already sorted by date

  const title = "Design Journal | Insights on Minimalist Design";
  const description = `Explore ${postCount} articles across ${categories.join(", ")}, featuring our latest insights on "${latestPost?.title}". Discover our perspective on design, technology, and user experience.`;

  // Get the latest post's cover image URL
  const imageUrl = latestPost?.coverImage 
    ? (typeof latestPost.coverImage === "string" 
        ? latestPost.coverImage 
        : latestPost.coverImage?.thumbnails?.full?.url || latestPost.coverImage?.url)
    : `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-blog.jpg`;

  // Get image dimensions
  const imageWidth = latestPost?.coverImage && typeof latestPost.coverImage !== "string"
    ? latestPost.coverImage?.thumbnails?.full?.width || 1200
    : 1200;
  const imageHeight = latestPost?.coverImage && typeof latestPost.coverImage !== "string"
    ? latestPost.coverImage?.thumbnails?.full?.height || 630
    : 630;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: imageUrl,
          width: imageWidth,
          height: imageHeight,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    // Add more dynamic metadata
    keywords: [...categories, 'blog', 'design', 'minimalism', 'user experience'],
    authors: posts.slice(0, 3).map(post => ({ 
      name: post.author.name,
      url: `${process.env.NEXT_PUBLIC_BASE_URL}/blog?author=${encodeURIComponent(post.author.name)}`,
    })),
    category: 'Blog',
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/blog`,
      types: {
        'application/rss+xml': `${process.env.NEXT_PUBLIC_BASE_URL}/blog/feed.xml`,
      },
    },
  };
}

export default async function Blog() {
  const posts = await getAllBlogPosts();
  const categories = [...new Set(posts.map(post => post.category))];
  
  return (
    <>
      <header className="mb-24">
        <h1 className="text-3xl font-medium mb-6">Design Journal</h1>
        <p className="text-dark-600 dark:text-gray-400 max-w-lg">
          Exploring {categories.join(", ")} through the lens of minimalism and functionality. 
          Discover our insights on design, technology, and user experience.
        </p>
      </header>

      <Suspense fallback={<BlogSkeleton />}>
        <BlogListWrapper />
      </Suspense>
    </>
  );
}

async function BlogListWrapper() {
  const posts = await getAllBlogPosts();
  return <BlogList posts={posts} />;
}
