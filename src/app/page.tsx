import Link from "next/link";
import Image from "next/image";
import {
  getProjectsFromAirtable,
  getBlogPostsFromAirtable,
  getCompaniesFromAirtable,
  getTestimonialsFromAirtable,
} from "@/lib/airtable";
import { getBadges } from "@/lib/data";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Suspense } from "react";
import CompanyList from "@/components/CompanyList";

function CompanySkeleton() {
  return (
    <div className="grid lg:grid-cols-2 gap-x-8 gap-y-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="flex h-12">
          <div className="w-12 h-full relative flex-shrink-0">
            <div className="absolute inset-0 bg-dark-100 dark:bg-dark-800 rounded-lg animate-pulse" />
          </div>
          <div className="ml-6 border-b border-dark-200 dark:border-dark-800 w-full flex items-center justify-between">
            <div className="h-4 w-32 bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
            <div className="flex items-center">
              <div className="h-4 w-20 bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

async function CompanyListWrapper() {
  //await new Promise((resolve) => setTimeout(resolve, 3000));
  const companies = await getCompaniesFromAirtable();
  return <CompanyList companies={companies} />;
}

export const revalidate = 3600; // Revalidate every hour

export default async function Home() {
  const projects = await getProjectsFromAirtable();
  const posts = await getBlogPostsFromAirtable();
  const badges = await getBadges();
  const testimonials = await getTestimonialsFromAirtable();

  if (!projects) return null;

  return (
    <>
      {/* Hero Section */}
      <header className="mb-24">
        <div className="flex flex-col gap-4 mb-16">
          {/* Badges */}
          <div className="flex flex-wrap gap-4">
            {badges.map((badge) => (
              <Link
                prefetch={true}
                key={badge.id}
                href={badge.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-1 text-sm text-dark-600 dark:text-gray-400 bg-dark-50 dark:bg-dark-100 rounded-lg hover:bg-gray-200 dark:hover:bg-dark-300 transition-colors"
              >
                <badge.image className="w-4 h-4" />
                <span>{badge.name}</span>
              </Link>
            ))}
          </div>
          {/* Profile Links */}
          <div className="flex flex-wrap gap-4">
            <Link
              prefetch={true}
              href="https://clutch.co/profile/agency"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white flex items-center gap-2"
            >
              <span>View on Clutch</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <span className="text-dark-300 dark:text-gray-700">•</span>
            <Link
              prefetch={true}
              href="https://www.behance.net/agency"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white flex items-center gap-2"
            >
              <span>View on Behance</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <span className="text-dark-300 dark:text-gray-700">•</span>
            <Link
              prefetch={true}
              href="https://dribbble.com/agency"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white flex items-center gap-2"
            >
              <span>View on Dribbble</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
        {/*         <div className="grid md:grid-cols-[2fr,3fr] gap-16 items-start">
         */}{" "}
        <div className="space-y-8">
          <h1 className="text-4xl font-medium max-w-2xl">
            We assist brands to use technology efficiently.
          </h1>
          {/*             <h1 className="text-3xl font-medium">Design that serves purpose</h1>
            <p className="text-dark-600 dark:text-gray-400">
              We create digital experiences that embody Dieter Rams' principles:
              clear, honest, and focused on what matters.
            </p> */}
          <div className="flex flex-wrap gap-4">
            <Link
              prefetch={true}
              href="/contact"
              className="group flex items-center text-base"
            >
              <span className="mr-2">Start a Project</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <span className="text-dark-300 dark:text-gray-700">•</span>
            <Link
              prefetch={true}
              href="/contact"
              className="group flex items-center text-base"
            >
              <span className="mr-2">Schedule a Call</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
        {/* <div className="aspect-[4/3] rounded-lg overflow-hidden bg-dark-50 dark:bg-dark-100 border border-dark-200 dark:border-dark-800 p-8">
            <div className="h-full flex flex-col">
              <div className="flex-1 grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-xs text-dark-500 dark:text-gray-400">
                    Projects Completed
                  </div>
                  <div className="text-3xl font-medium">150+</div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs text-dark-500 dark:text-gray-400">
                    Years of Experience
                  </div>
                  <div className="text-3xl font-medium">10+</div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs text-dark-500 dark:text-gray-400">
                    Client Satisfaction
                  </div>
                  <div className="text-3xl font-medium">98%</div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs text-dark-500 dark:text-gray-400">
                    Team Members
                  </div>
                  <div className="text-3xl font-medium">25+</div>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-dark-200 dark:border-dark-800">
                <blockquote className="text-dark-600 dark:text-gray-400 text-sm leading-relaxed">
                  "Good design is as little design as possible. Less, but better
                  – because it concentrates on the essential aspects, and the
                  products are not burdened with non-essentials."
                  <footer className="mt-2 text-xs text-dark-500">
                    — Dieter Rams
                  </footer>
                </blockquote>
              </div>
            </div>
          </div> */}
        {/*         </div>
         */}{" "}
      </header>

      {/* Companies Section */}
      <section className="py-32 border-t border-dark-200 dark:border-dark-800">
        <h2 className="text-3xl font-medium mb-16">
          Companies We've Worked With
        </h2>
        <Suspense fallback={<CompanySkeleton />}>
          <CompanyListWrapper />
        </Suspense>
      </section>

      {/* Selected Works */}
      {projects.length > 0 && (
        <section className="py-32 border-t border-dark-200 dark:border-dark-800">
          <div className="flex justify-between items-baseline mb-16">
            <h2 className="text-3xl font-medium">Selected Works</h2>
            <Link
              prefetch={true}
              href="/portfolio"
              className="text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white inline-flex items-center gap-2 group"
            >
              <span>View All</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="space-y-32">
            {projects.map((project, index) => (
              <Link
                prefetch={true}
                key={project.id}
                href={`/portfolio/${project.slug}`}
                className="group block py-12 first:pt-0 last:pb-0"
              >
                <article className="flex flex-col md:flex-row gap-6 items-start relative">
                  <div className="max-w-60 aspect-video rounded-lg overflow-hidden bg-dark-100 dark:bg-dark-100 flex-shrink-0">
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
                      <span className="text-sm text-dark-500 dark:text-gray-400">
                        {project.category}
                      </span>
                    </div>
                    <p className="text-dark-600 dark:text-gray-400 line-clamp-2 mb-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.services.map((service) => (
                        <span
                          key={service}
                          className="text-xs text-dark-500 dark:text-gray-400"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="absolute right-0 bottom-0 md:static md:flex md:items-center">
                    <div className="flex items-center text-sm text-dark-500 dark:text-gray-400 group-hover:text-dark-900 dark:group-hover:text-white transition-colors whitespace-nowrap">
                      <span className="mr-2">View Project</span>
                      <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Client Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-32 border-t border-dark-200 dark:border-dark-800">
          <div className="flex justify-between items-baseline mb-16">
            <h2 className="text-3xl font-medium">Client Stories</h2>
          </div>
          <div className="grid grid-cols-1 gap-16">
            {testimonials.map((testimonial) => (
              <Link
                prefetch={true}
                key={testimonial.id}
                href={
                  testimonial.slug ? `/portfolio/${testimonial.slug}` : "/#"
                }
                className="group"
              >
                <article className="grid md:grid-cols-[1fr,2fr] gap-8 items-start">
                  <div className="space-y-4">
                    <div className="aspect-square w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src={testimonial.image?.url}
                        alt={testimonial.author}
                        width={100}
                        height={100}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        placeholder="blur"
                        blurDataURL={testimonial.image?.thumbnails?.small?.url}
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-1">
                        {testimonial.author}
                      </h3>
                      <p className="text-sm text-dark-500 dark:text-gray-400">
                        {testimonial.role} at {testimonial.company}
                      </p>
                    </div>
                  </div>
                  <div>
                    <blockquote>
                      <p className="text-lg text-dark-600 dark:text-gray-400 mb-6 leading-relaxed">
                        "{testimonial.quote}"
                      </p>
                    </blockquote>
                    <div className="flex items-center text-sm text-dark-500 dark:text-gray-400 group-hover:text-dark-900 dark:group-hover:text-white transition-colors">
                      <span>View Project</span>
                      <ArrowRightIcon className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Latest Posts */}
      {posts.length > 0 && (
        <section className="py-32 border-t border-dark-200 dark:border-dark-800">
          <div className="flex justify-between items-baseline mb-16">
            <h2 className="text-3xl font-medium">Latest Posts</h2>
            <Link
              prefetch={true}
              href="/blog"
              className="text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white inline-flex items-center gap-2 group"
            >
              <span>View All</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="space-y-32">
            {posts.map((post, index) => (
              <Link
                prefetch={true}
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group block py-12 first:pt-0 last:pb-0"
              >
                <article className="flex flex-col md:flex-row gap-6 items-start relative">
                  <div className="max-w-60 aspect-video rounded-lg overflow-hidden bg-dark-100 dark:bg-dark-100 flex-shrink-0">
                    <Image
                      src={post.coverImage?.url}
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
                      <span>•</span>
                      <span>{post.readTime}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>
                    <h2 className="text-lg font-medium mb-2">{post.title}</h2>
                    <p className="text-dark-600 dark:text-gray-400 line-clamp-2">
                      {post.description}
                    </p>
                  </div>
                  <div className="absolute right-0 bottom-0 md:static md:flex md:items-center">
                    <div className="flex items-center text-sm text-dark-500 dark:text-gray-400 group-hover:text-dark-900 dark:group-hover:text-white transition-colors whitespace-nowrap">
                      <span className="mr-2">Read Post</span>
                      <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
