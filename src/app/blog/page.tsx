import { getBlogPosts } from "@/lib/data";
import BlogList, { BlogSkeleton } from "./BlogList";
import { Suspense } from "react";
import { Metadata } from "next";
import { Header } from "@/components/Header";

const blogPosts = await getBlogPosts("All");

export async function generateMetadata(): Promise<Metadata> {
  const posts = await blogPosts;
  const postCount = posts.length;
  const categories = [...new Set(posts.map((post) => post.category))];
  const latestPost = posts[0]; // Posts are already sorted by date

  const title = "Design Journal | Insights on Minimalist Design";
  const description = `Explore ${postCount} articles across ${categories.join(
    ", "
  )}, featuring our latest insights on "${
    latestPost?.title
  }". Discover our perspective on design, technology, and user experience.`;

  // Get the latest post's cover image URL
  const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-blog.jpg`;

  // Get image dimensions
  const imageWidth = 1200;
  const imageHeight = 630;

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
  };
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

      <Suspense fallback={<BlogSkeleton />}>
        <BlogListWrapper />
      </Suspense>
    </>
  );
}

async function BlogListWrapper() {
  const posts = await blogPosts;
  return <BlogList posts={posts} />;
}
