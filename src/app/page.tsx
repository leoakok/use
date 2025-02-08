import Link from "next/link";
import Image from "next/image";
import {
  getProjectsFromAirtable,
  getBlogPostsFromAirtable,
  getCompaniesFromAirtable,
  getTestimonialsFromAirtable,
  getSiteConfig,
} from "@/lib/airtable";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Suspense } from "react";
import CompanyList from "@/components/CompanyList";
import { SiAirtable } from "react-icons/si";
import { SchemaOrg } from '@/components/SchemaOrg';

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
  const companies = await getCompaniesFromAirtable();
  return <CompanyList companies={companies} />;
}

export const revalidate = 86400; // Revalidate every 24 hours

export default async function Home() {
  const projects = await getProjectsFromAirtable();
  const posts = await getBlogPostsFromAirtable();
  const testimonials = await getTestimonialsFromAirtable();
  const siteConfig = await getSiteConfig();

  if (!projects) return null;

  // Generate local business schema
  const socialLinks = [
    siteConfig?.socialLinks?.twitter,
    siteConfig?.socialLinks?.linkedin,
    siteConfig?.socialLinks?.github,
  ].filter((link): link is string => typeof link === 'string');

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://useefficiently.com';

  const localBusinessSchema = {
    '@type': 'LocalBusiness' as const,
    name: siteConfig?.siteName || 'UseEfficiently',
    description: siteConfig?.siteDescription || 'Digital Design & Development Agency',
    url: baseUrl,
    logo: {
      '@type': 'ImageObject' as const,
      url: `${baseUrl}/images/logo.png`,
    },
    image: {
      '@type': 'ImageObject' as const,
      url: `${baseUrl}/images/office.jpg`,
    },
    address: {
      '@type': 'PostalAddress' as const,
      streetAddress: '123 Design Street',
      addressLocality: 'San Francisco',
      addressRegion: 'CA',
      postalCode: '94105',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates' as const,
      latitude: 37.7749,
      longitude: -122.4194,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint' as const,
        telephone: '+1-415-555-0123',
        contactType: 'customer service',
        email: siteConfig?.contactEmail || 'contact@useefficiently.com',
        areaServed: ['US', 'GB', 'CA'],
        availableLanguage: ['English'],
      },
    ],
    sameAs: socialLinks,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification' as const,
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
    ],
    priceRange: '$$$',
    currenciesAccepted: 'USD',
    paymentAccepted: 'Cash, Credit Card',
  };

  return (
    <>
      <SchemaOrg data={localBusinessSchema} />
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
            {projects.map((project) => (
              <Link
                prefetch={true}
                key={project.id}
                href={`/portfolio/${project.slug}`}
                className="group block"
              >
                <article className="flex flex-col md:flex-row gap-6 items-start relative">
                  <div className="max-w-60 aspect-video rounded-lg overflow-hidden bg-dark-100 dark:bg-dark-100 flex-shrink-0">
                    <Image
                      src={
                        project.coverImage?.thumbnails?.large?.url ||
                        project.coverImage?.url
                      }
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
                    <span className="text-sm text-dark-500 dark:text-gray-400">
                      {project.category}
                    </span>
                    <div className="flex items-baseline gap-4 mb-2">
                      <h2 className="text-lg font-medium">{project.title}</h2>
                    </div>
                    <p className="text-dark-600 dark:text-gray-400 line-clamp-2">
                      {project.description}
                    </p>
                    {/* <div className="flex flex-wrap gap-2">
                      {project.services.map((service) => (
                        <span
                          key={service}
                          className="text-xs text-dark-500 dark:text-gray-400"
                        >
                          {service}
                        </span>
                      ))}
                    </div> */}
                  </div>

                  {/* <div className="flex items-center text-sm text-dark-500 dark:text-gray-400 group-hover:text-dark-900 dark:group-hover:text-white transition-colors whitespace-nowrap">
                      <span className="mr-2">View Project</span>
                      <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div> */}
                  <div className="right-0 bottom-0 flex items-center text-sm text-dark-500 dark:text-gray-400 md:opacity-0 md:group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    <span className="mr-2">View Project</span>
                    <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1 flex-shrink-0" />
                  </div>
                </article>
              </Link>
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
                        src={
                          testimonial.image?.thumbnails?.large?.url ||
                          testimonial.image?.url
                        }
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
                        &quot;{testimonial.quote}&quot;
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
          </div>
        </section>
      )}
    </>
  );
}
