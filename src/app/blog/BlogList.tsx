"use client";

import { BlogPost } from "@/lib/data";
import { useState, useEffect } from "react";
import { Card } from "@/components/Card";

interface BlogListProps {
  posts: BlogPost[];
}

function BlogSkeleton() {
  return (
    <div className="space-y-16">
      {/* Tag Skeleton */}
      <div className="flex flex-wrap gap-2">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="h-8 px-3 py-1 bg-dark-100 dark:bg-dark-800 rounded-lg animate-pulse"
            style={{ width: "100px" }}
          />
        ))}
      </div>

      {/* Posts Skeleton */}
      <div className="divide-y divide-dark-200 dark:divide-dark-800">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="py-12 first:pt-0 last:pb-0">
            <div className="flex flex-col md:flex-row gap-6 items-start relative">
              {/* Image */}
              <div className="w-60 max-w-full aspect-video rounded-lg overflow-hidden bg-dark-100 dark:bg-dark-800 animate-pulse flex-shrink-0" />

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* Meta */}
                <div className="flex items-baseline gap-4 mb-2">
                  <div className="h-4 w-16 bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
                  <div className="h-4 w-1 bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
                  <div className="h-4 w-16 bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
                  <div className="h-4 w-1 bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
                  <div className="h-4 w-16 bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
                </div>

                {/* Title */}
                <div className="h-6 w-3/4 bg-dark-100 dark:bg-dark-800 rounded animate-pulse mb-2" />

                {/* Description */}
                <div className="h-4 w-full bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
              </div>

              {/* Read Post Button */}
              <div className="absolute right-0 bottom-0 md:static md:flex md:items-center">
                <div className="flex items-center gap-2">
                  <div className="h-4 w-16 bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
                  <div className="h-4 w-4 bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BlogList({ posts }: BlogListProps) {
  const [selectedTag, setSelectedTag] = useState("All");
  const [tags, setTags] = useState<string[]>(["All"]);

  useEffect(() => {
    // Extract unique categories from posts
    const uniqueTags = ["All", ...new Set(posts.map((p) => p.category))];
    setTags(uniqueTags);
  }, [posts]);

  const filteredPosts =
    selectedTag === "All"
      ? posts
      : posts.filter((post) => post.category === selectedTag);
  {
    /* <div className="space-y-12">
            {filteredPosts.map((post, index) => (
              <Link
                prefetch={true}
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group block"
              >
                <article className="flex flex-col md:flex-row gap-6 items-start relative">
                  <div className="max-w-60 aspect-video rounded-lg overflow-hidden bg-dark-100 dark:bg-dark-100 flex-shrink-0">
                    <Image
                      src={
                        post.coverImage?.thumbnails?.large?.url ||
                        post.coverImage?.url
                      }
                      alt={post.title}
                      className="w-full h-full object-cover"
                      width={800}
                      height={600}
                      placeholder="blur"
                      blurDataURL={post.coverImage?.thumbnails?.small?.url}
                      priority={index < 2}
                      loading={index < 2 ? "eager" : "lazy"}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-4 mb-2 text-sm text-dark-500 dark:text-gray-400">
                      <span>{post.category}</span>
                      <span className="text-dark-300 dark:text-gray-700">
                        •
                      </span>
                      <span>{post.readTime}</span>
                      <span className="text-dark-300 dark:text-gray-700">
                        •
                      </span>
                      <span>{post.date}</span>
                    </div>
                    <h2 className="text-lg font-medium mb-2">{post.title}</h2>
                    <p className="text-dark-600 dark:text-gray-400 line-clamp-2">
                      {post.description}
                    </p>
                  </div>
                  <div className="right-0 bottom-0 flex items-center text-sm text-dark-500 dark:text-gray-400 md:opacity-0 md:group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    <span className="mr-2">Read Post</span>
                    <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1 flex-shrink-0" />
                  </div>
                </article>
              </Link>
            ))}
          </div> */
  }
  return (
    <>
      {filteredPosts.length > 0 ? (
        <div className="space-y-16">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                  selectedTag === tag
                    ? "bg-dark-100 text-white dark:bg-white dark:text-gray-900"
                    : "text-dark-600 dark:text-gray-400 hover:bg-dark-100 hover:text-white dark:hover:bg-dark-800 dark:hover:text-dark-100"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
          <div className="space-y-12">
            {filteredPosts.map((post, index) => (
              <Card
                key={post.id}
                id={index}
                slug={post.slug}
                title={post.title}
                description={post.description}
                image={post.coverImage}
                imageWidth={800}
                imageHeight={600}
                link={`/blog/${post.slug}`}
                linkText="Read Post"
                titleClassName="text-lg font-medium"
                descriptionClassName="text-dark-600 dark:text-gray-400 line-clamp-2"
                articleClassName="flex flex-col md:flex-row gap-6 items-start relative"
                imageClassName="max-w-60 aspect-video rounded-lg overflow-hidden bg-dark-100 dark:bg-dark-100 flex-shrink-0 object-cover"
                details={[post.category, post.readTime, post.date]}
                detailsClassName="flex items-baseline gap-4 mb-2 text-sm text-dark-500 dark:text-gray-400"
                className="group block"
                contentClassName="flex-1 min-w-0"
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center text-dark-600 dark:text-gray-400">
          No posts found
        </div>
      )}
    </>
  );
}

export { BlogSkeleton };
