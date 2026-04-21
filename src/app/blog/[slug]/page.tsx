import Image from "next/image";
import { getBlogPostBySlug } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { BlogContent } from "./BlogContent";
import { ShareButton } from "./ShareButton";
import { Metadata, ResolvingMetadata } from "next";
import { Breadcrumb } from "@/components/Breadcrumb";
import Section from "@/components/Section";
import BlogList from "../BlogList";
import { cache } from "react";
import { 
  createArticleStructuredData, 
  createBaseMetadata, 
  getAbsoluteImageUrl,
  getAbsoluteUrl,
  createArticleOpenGraph
} from "@/lib/metadata";

type Props = {
  params: {
    slug: string;
  };
  searchParams: { [key: string]: string | string[] | undefined };
};

// Shared data fetching function with cache to avoid redundant fetches
const getBlogPost = cache(async (slug: string) => {
  return getBlogPostBySlug(slug);
});

// Generate metadata for the page
export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // Fetch data for metadata
  const post = await getBlogPost(params.slug);

  // Handle case when post is not found
  if (!post) {
    return {
      title: 'Post Not Found | Design Journal',
      description: 'The requested blog post could not be found.',
    };
  }

  // Get the actual cover image URL with proper absolute URL
  const relativeImageUrl = post.coverImage[0]?.thumbnails?.large?.url || post.coverImage[0]?.url;
  const absoluteImageUrl = getAbsoluteImageUrl(relativeImageUrl);
  const canonicalUrl = getAbsoluteUrl(`/blog/${params.slug}`);

  // Use template literals for dynamic content
  const title = `${post.title} | Design Journal`;
  const postDate = new Date(post.date).toISOString();
  
  // Extract parent metadata for inheritance
  const parentMetadata = await parent;
  const siteDescription = parentMetadata.description || 'Design Journal - Insights on Minimalist Design';

  // Create base metadata with our utility
  const baseMetadata = createBaseMetadata({
    title,
    description: post.description || siteDescription,
    path: `/blog/${params.slug}`,
    imageUrl: absoluteImageUrl,
    type: 'article'
  });
  
  // Create article OpenGraph data
  const articleOpenGraph = createArticleOpenGraph({
    title,
    description: post.description,
    url: canonicalUrl,
    imageUrl: absoluteImageUrl,
    publishedTime: postDate,
    modifiedTime: postDate,
    authors: [post.authorName],
    section: post.category,
    tags: ['design', 'journal', post.category].filter(Boolean) as string[]
  });
  
  // Create structured data for the article
  const articleStructuredData = createArticleStructuredData({
    title: post.title,
    description: post.description,
    imageUrl: absoluteImageUrl,
    authorName: post.authorName,
    publishDate: postDate,
    url: canonicalUrl
  });

  // Return enhanced metadata
  return {
    ...baseMetadata,
    authors: [{ name: post.authorName }],
    keywords: ['design', 'journal', post.category, 'blog'].filter(Boolean),
    openGraph: articleOpenGraph,
    twitter: {
      ...baseMetadata.twitter,
      creator: "@yourtwitterhandle", // Replace with your Twitter handle
    },
    // Structured data for articles
    other: {
      'application/ld+json': JSON.stringify(articleStructuredData)
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  // Use the shared cached function for data fetching
  const post = await getBlogPost(params.slug);
  
  // Get related posts for the "Read other blog posts" section
  const relatedPosts = await getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Breadcrumb />
      {/* Back Link */}
      <div className="flex justify-between items-center mb-16">
        <Link
          prefetch={true}
          href="/blog"
          className="inline-flex items-center space-x-2 text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Journal</span>
        </Link>
        <ShareButton
          title={post.title}
          description={post.description}
          imageUrl={
            post.coverImage[0]?.thumbnails?.large?.url ||
            post.coverImage[0]?.url
          }
        />
      </div>

      {/* Post Header */}
      <header className="mb-16">
        <div className="space-y-6">
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-dark-500">{post.category}</span>
            <span className="text-sm">{post.date}</span>
          </div>
          <h1 className="text-3xl font-medium">{post.title}</h1>
          <p className="text-dark-600 dark:text-gray-400">{post.description}</p>
        </div>

        <div className="flex items-center space-x-4 mt-8">
          <div className="w-12 h-12 rounded-full overflow-hidden">
            <Image
              src={
                post.authorImage[0]?.thumbnails?.large?.url ||
                post.authorImage[0]?.url
              }
              alt={post.authorName}
              className="w-full h-full object-cover"
              width={48}
              height={48}
              placeholder="blur"
              blurDataURL={post.authorImage[0]?.thumbnails?.small?.url}
              loading="lazy"
            />
          </div>
          <div>
            <p className="font-medium">{post.authorName}</p>
            <p className="text-sm text-dark-500 dark:text-gray-400">
              {post.authorRole} • {post.readTime}
            </p>
          </div>
        </div>
      </header>

      {/* Cover Image */}
      <div className="aspect-[21/9] rounded-lg overflow-hidden mb-16">
        <Image
          src={
            post.coverImage[0]?.thumbnails?.large?.url ||
            post.coverImage[0]?.url
          }
          alt={post.title}
          className="w-full h-full object-cover"
          width={800}
          height={630}
          placeholder="blur"
          blurDataURL={post.coverImage[0]?.thumbnails?.small?.url}
          loading="lazy"
        />
      </div>

      {/* Post Content */}
      <BlogContent content={post.content} />
      
      {/* Call to Action */}
      <Section
        title="Read other blog posts"
        description="Let's discuss how we can help you achieve your goals with our services."
      >
        <BlogList posts={Array.isArray(relatedPosts) ? relatedPosts : []} />
      </Section>
    </>
  );
}
