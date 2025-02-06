"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { useState, useEffect } from "react";
import { Project } from "@/lib/airtable";

interface PortfolioListProps {
  projects: Project[];
}

function PortfolioSkeleton() {
  return (
    <div className="space-y-16">
      {/* Tags Skeleton */}
      <div className="flex flex-wrap gap-2">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="h-8 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse"
            style={{ width: "100px" }}
          />
        ))}
      </div>

      {/* Projects Skeleton */}
      <div className="divide-y divide-gray-200 dark:divide-gray-800">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="py-12 first:pt-0 last:pb-0">
            <div className="flex flex-col md:flex-row gap-6 items-start relative">
              {/* Image */}
              <div className="w-60 max-w-full aspect-video rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 animate-pulse flex-shrink-0" />

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-4 mb-2">
                  <div className="h-6 w-48 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
                  <div className="h-4 w-24 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
                </div>
                <div className="h-4 w-full bg-gray-100 dark:bg-gray-800 rounded animate-pulse mb-4" />
                <div className="flex flex-wrap gap-2">
                  {[...Array(3)].map((_, j) => (
                    <div
                      key={j}
                      className="h-4 w-16 bg-gray-100 dark:bg-gray-800 rounded animate-pulse"
                    />
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="absolute right-0 bottom-0 md:static md:flex md:items-center">
                <div className="flex items-center gap-2">
                  <div className="h-4 w-20 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
                  <div className="h-4 w-4 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PortfolioList({ projects }: PortfolioListProps) {
  const [selectedTag, setSelectedTag] = useState("All");
  const [tags, setTags] = useState<string[]>(["All"]);

  useEffect(() => {
    // Extract unique tags from projects
    const uniqueTags = ["All", ...new Set(projects.flatMap((p) => p.services))];
    setTags(uniqueTags);
  }, [projects]);

  const filteredProjects =
    selectedTag === "All"
      ? projects
      : projects.filter((project) => project.services.includes(selectedTag));

  /* <div className="space-y-16">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                selectedTag === tag
                  ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {filteredProjects.map((project) => (
            <Link
            prefetch={true}
              key={project.id}
              href={`/portfolio/${project.slug}`}
              className="group block py-12 first:pt-0 last:pb-0"
            >
              <article className="grid md:grid-cols-[1fr,2fr,120px] gap-8 items-start">
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-900 flex-shrink-0">
                  <Image
                    src={project.coverImage?.url}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    width={100}
                    height={100}
                    placeholder="blur"
                    blurDataURL={project.coverImage?.thumbnails?.small?.url}
                    loading="lazy"
                  />
                </div>
                <div>
                  <div className="flex items-baseline gap-4 mb-2">
                    <h2 className="text-lg font-medium">{project.title}</h2>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service) => (
                      <span
                        key={service}
                        className="text-xs text-gray-500 dark:text-gray-400"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-end">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                    <span className="mr-2">View Project</span>
                    <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div> */
  return (
    <div className="space-y-16">
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              selectedTag === tag
                ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="divide-y divide-gray-200 dark:divide-gray-800">
        {filteredProjects.map((project) => (
          <Link
            prefetch={true}
            key={project.id}
            href={`/portfolio/${project.slug}`}
            className="group block py-12 first:pt-0 last:pb-0"
          >
            <article className="flex flex-col md:flex-row gap-6 items-start relative">
              <div className="max-w-60 aspect-video rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-900 flex-shrink-0">
                <Image
                  src={project.coverImage?.url}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  width={800}
                  height={600}
                  placeholder="blur"
                  blurDataURL={project.coverImage?.thumbnails?.small?.url}
                  loading="lazy"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-4 mb-2">
                  <h2 className="text-lg font-medium">{project.title}</h2>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {project.category}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.services.map((service) => (
                    <span
                      key={service}
                      className="text-xs text-gray-500 dark:text-gray-400"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
              <div className="absolute right-0 bottom-0 md:static md:flex md:items-center">
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors whitespace-nowrap">
                  <span className="mr-2">View Project</span>
                  <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}

export { PortfolioSkeleton };
