import Image from "next/image";
import { getBlogPostBySlug } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { BlogContent } from "./BlogContent";
import { ShareButton } from "./ShareButton";
import { Metadata } from "next";
import { Breadcrumb } from "@/components/Breadcrumb";
import Section from "@/components/Section";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

// Generate metadata for the page
export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;

  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    return {};
  }

  // Get the actual cover image URL
  const imageUrl =
    post.coverImage[0]?.thumbnails?.large?.url || post.coverImage[0]?.url;

  // Get image dimensions
  const imageWidth = 1200;
  const imageHeight = 630;

  return {
    title: `${post.title} | Design Journal`,
    description: post.description,
    authors: [{ name: post.author.name }],
    openGraph: {
      title: `${post.title} | Design Journal`,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: [post.author.name],
      images: [
        {
          url: imageUrl,
          width: imageWidth,
          height: imageHeight,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Design Journal`,
      description: post.description,
      images: [imageUrl],
      creator: "@yourtwitterhandle", // Replace with your Twitter handle
    },
  };
}

export default async function BlogPostPage(props: Props) {
  const params = await props.params;
  const post = await getBlogPostBySlug(params.slug);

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
                post.author.image[0]?.thumbnails?.large?.url ||
                post.author.image[0]?.url
              }
              alt={post.author.name}
              className="w-full h-full object-cover"
              width={48}
              height={48}
              placeholder="blur"
              blurDataURL={post.author.image[0]?.thumbnails?.small?.url}
              loading="lazy"
            />
          </div>
          <div>
            <p className="font-medium">{post.author.name}</p>
            <p className="text-sm text-dark-500 dark:text-gray-400">
              {post.author.role} • {post.readTime}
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
        title="Start a Project"
        description="Let's discuss how we can help you achieve your goals with our services."
      >
        <Link prefetch={true} href="/contact" className="button inline-flex">
          Get in Touch
        </Link>
      </Section>
    </>
  );
}
