import Link from "next/link";
import Image from "next/image";
import {
  getProjects,
  getBlogPosts,
  getCompanies,
  getTestimonials,
  getSiteConfig,
} from "@/lib/data";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Suspense } from "react";
import CompanyList from "@/components/CompanyList";
import { SiAirtable, SiLinkedin, SiX, SiInstagram } from "react-icons/si";
import { Card } from "@/components/Card";
import { FiLinkedin } from "react-icons/fi";

function CompanySkeleton() {
  return (
    <div className="grid lg:grid-cols-2 gap-x-8 gap-y-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="flex h-12">
          <div className="w-12 h-full relative flex-shrink-0">
            <div className="absolute inset-0 bg-dark-100 dark:bg-dark-800 rounded-lg animate-pulse" />
          </div>
          <div className="ml-6 border-b border-dark-200 dark:border-gray-800 w-full flex items-center justify-between">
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
  const companies = await getCompanies();
  return <CompanyList companies={companies} />;
}

export default async function Home() {
  const projects = await getProjects("Featured");
  const posts = await getBlogPosts("Featured");
  const testimonials = await getTestimonials();
  //const siteConfig = await getSiteConfig();

  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL;

  return (
    <>
      {/* Hero Section */}
      <section className="mb-32">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <Link
              href="http://ecosystem.airtable.com/consultants/useefficiently"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FCF9FF] dark:bg-dark-100 border border-[#E9D5FF] dark:border-gray-800 rounded-lg group transition-colors hover:bg-[#F5EBFF] dark:hover:bg-dark-200"
            >
              <SiAirtable className="w-5 h-5 text-[#7E22CE] dark:text-purple-300" />
              <span className="text-sm text-[#7E22CE] dark:text-purple-300">
                Airtable Services Partner
              </span>
              <ArrowRightIcon className="w-4 h-4 text-[#7E22CE] dark:text-purple-300 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="http://ecosystem.airtable.com/consultants/useefficiently"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 p-1.5 bg-[#F7F7F7] dark:bg-dark-100 border border-[#E8E8E8] dark:border-gray-800 rounded-lg group transition-colors hover:bg-[#E8E8E8] dark:hover:bg-dark-200"
            >
              <FiLinkedin className="w-5 h-5 text-black dark:text-white" />
            </Link>
            <Link
              href="http://ecosystem.airtable.com/consultants/useefficiently"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 p-1.5 bg-[#F7F7F7] dark:bg-dark-100 border border-[#E8E8E8] dark:border-gray-800 rounded-lg group transition-colors hover:bg-[#E8E8E8] dark:hover:bg-dark-200"
            >
              <SiX className="w-5 h-5 text-black dark:text-white" />
            </Link>
          </div>

          <h1 className="text-4xl font-medium">
            We create meaningful digital experiences through minimalist design
            principles.
          </h1>

          <p className="text-dark-600 dark:text-gray-400 max-w-lg">
            Our approach is guided by Dieter Rams&apos; principles of good
            design, focusing on innovation, usefulness, and environmental
            consciousness.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              prefetch={true}
              href="/schedule-meeting"
              className="inline-flex items-center gap-2 px-4 py-2 bg-dark-100 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:bg-dark-200 dark:hover:bg-gray-100 transition-colors whitespace-nowrap"
            >
              <span>Book a free consultation</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-4 py-2 border border-dark-200 dark:border-gray-800 rounded-lg hover:bg-dark-50 dark:hover:bg-dark-800 transition-colors whitespace-nowrap"
            >
              <span>About us</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="py-32 border-t border-dark-200 dark:border-gray-800">
        <h2 className="text-3xl font-medium mb-16">
          Companies We&apos;ve Worked With
        </h2>
        <Suspense fallback={<CompanySkeleton />}>
          <CompanyListWrapper />
        </Suspense>
      </section>

      {/* Selected Works */}
      {projects.length > 0 && (
        <section className="py-32 border-t border-dark-200 dark:border-gray-800">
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
          <div className="space-y-12">
            {projects.map((project, index) => (
              <Card
                key={project.id}
                index={index}
                link={`/portfolio/${project.slug}`}
                title={project.title}
                description={project.description}
                details={[project.category]}
                detailsClassName="text-sm text-dark-500 dark:text-gray-400"
                descriptionClassName="text-dark-600 dark:text-gray-400 line-clamp-2"
                image={project.coverImage[0]}
                imageWidth={800}
                imageHeight={600}
                linkText="View Project"
                titleClassName="text-lg font-medium"
                articleClassName="flex flex-col md:flex-row gap-6 items-start relative"
                imageClassName="max-w-60 aspect-video rounded-lg overflow-hidden bg-dark-100 dark:bg-dark-100 flex-shrink-0 object-cover"
              />
            ))}
          </div>
        </section>
      )}

      {/* Client Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-32 border-t border-dark-200 dark:border-gray-800">
          <div className="flex justify-between items-baseline mb-16">
            <h2 className="text-3xl font-medium">Client Stories</h2>
          </div>
          <div className="grid grid-cols-1 gap-16">
            {testimonials.map((testimonial) => (
              <article className="group" key={testimonial.id}>
                <Link
                  prefetch={true}
                  href={
                    testimonial.slug ? `/portfolio/${testimonial.slug}` : "/#"
                  }
                  className="grid md:grid-cols-[1fr,2fr] gap-8 items-start"
                >
                  <div className="space-y-4">
                    <div className="aspect-square w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src={
                          testimonial.image[0]?.thumbnails?.large?.url ||
                          testimonial.image[0]?.url
                        }
                        alt={testimonial.author}
                        width={100}
                        height={100}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        placeholder="blur"
                        blurDataURL={
                          testimonial.image[0]?.thumbnails?.small?.url
                        }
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
                        &quot;{testimonial.quote}&quot;
                      </p>
                    </blockquote>
                    <div className="flex items-center text-sm text-dark-500 dark:text-gray-400 group-hover:text-dark-900 dark:group-hover:text-white transition-colors">
                      <span>View Project</span>
                      <ArrowRightIcon className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Latest Posts */}
      {posts.length > 0 && (
        <section className="py-32 border-t border-dark-200 dark:border-gray-800">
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
          <div className="space-y-12">
            {posts.map((post, index) => (
              <Card
                key={post.id}
                index={index}
                title={post.title}
                description={post.description}
                image={post.coverImage[0]}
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
        </section>
      )}
    </>
  );
}
