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
  const latestPost = posts[0];
  const title = "Design Journal | Insights on Minimalist Design";
  const description = `Explore ${postCount} articles across ${categories.join(
    ", "
  )}, featuring our latest insights on "${
    latestPost?.title
  }". Discover our perspective on design, technology, and user experience.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-blog.jpg`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${process.env.NEXT_PUBLIC_BASE_URL}/images/og-blog.jpg`],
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
