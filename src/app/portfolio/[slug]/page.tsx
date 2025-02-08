import Image from "next/image";
import { getProjectBySlugFromAirtable } from "@/lib/airtable";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { Metadata } from "next";
import { ProjectGallery } from "./ProjectGallery";
import { SchemaOrg } from "@/components/SchemaOrg";
import { Breadcrumb } from "@/components/Breadcrumb";

export const revalidate = 86400; // Revalidate every 24 hours

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

// Generate metadata for the page
export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const project = await getProjectBySlugFromAirtable(params.slug);

  if (!project) {
    return {
      title: "Project Not Found | Design Portfolio",
      description: "The requested project could not be found.",
    };
  }

  // Get the actual cover image URL
  const imageUrl =
    project.coverImage?.thumbnails?.large?.url || project.coverImage?.url;

  return {
    title: `${project.title} | Design Portfolio`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Design Portfolio`,
      description: project.description,
      type: "article",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
      publishedTime: project.year,
      tags: project.services,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Design Portfolio`,
      description: project.description,
      images: [imageUrl],
    },
    keywords: [...project.services, project.category, "design", "portfolio"],
    category: project.category,
  };
}

export default async function ProjectPage(props: Props) {
  const params = await props.params;
  const project = await getProjectBySlugFromAirtable(params.slug);
  if (!project) notFound();

  // Generate product schema
  const productSchema = {
    "@type": "Product" as const,
    name: project.title,
    description: project.description,
    image:
      project.coverImage?.thumbnails?.large?.url || project.coverImage?.url,
    brand: {
      "@type": "Organization",
      name: project.client || "UseEfficiently",
    },
    category: project.category,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      price: "0",
      priceCurrency: "USD",
    },
    review: project.testimonial
      ? {
          "@type": "Review",
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
          author: {
            "@type": "Person",
            name: project.testimonial.author,
          },
          reviewBody: project.testimonial.quote,
        }
      : undefined,
  };

  return (
    <>
      <SchemaOrg data={productSchema} />
      <Breadcrumb />
      <article className="max-w-4xl mx-auto">
        {/* Back Link */}
        <Link
          prefetch={true}
          href="/portfolio"
          className="inline-flex items-center space-x-2 text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white mb-16"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>

        {/* Project Header */}
        <header className="grid md:grid-cols-[2fr,3fr] gap-16 mb-24">
          <div>
            <div className="space-y-6 mb-8">
              <h1 className="text-3xl font-medium">{project.title}</h1>
              <p className="text-dark-600 dark:text-gray-400">
                {project.description}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-8">
              {project.client && (
                <div>
                  <dt className="text-sm text-dark-500 dark:text-gray-400 mb-1">
                    Client
                  </dt>
                  <dd className="font-medium">{project.client}</dd>
                </div>
              )}
              <div>
                <dt className="text-sm text-dark-500 dark:text-gray-400 mb-1">
                  Year
                </dt>
                <dd className="font-medium">{project.year}</dd>
              </div>
              <div>
                <dt className="text-sm text-dark-500 dark:text-gray-400 mb-1">
                  Category
                </dt>
                <dd className="font-medium">{project.category}</dd>
              </div>
              <div>
                <dt className="text-sm text-dark-500 dark:text-gray-400 mb-1">
                  Services
                </dt>
                <dd className="font-medium">{project.services.join(", ")}</dd>
              </div>
            </dl>
          </div>

          <div className="aspect-[4/3] rounded-lg overflow-hidden">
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
        </header>

        {/* Project Content */}
        <div className="space-y-24">
          {/* Challenge */}
          {project.challenge && (
            <section>
              <h2 className="text-2xl font-medium mb-8">Challenge</h2>
              <div className="grid md:grid-cols-[2fr,3fr] gap-16">
                <p className="text-dark-600 dark:text-gray-400">
                  {project.challenge}
                </p>
              </div>
            </section>
          )}

          {/* Solution */}
          {project.solution && (
            <section>
              <h2 className="text-2xl font-medium mb-8">Solution</h2>
              <div className="grid md:grid-cols-[2fr,3fr] gap-16">
                <p className="text-dark-600 dark:text-gray-400">
                  {project.solution}
                </p>
              </div>
            </section>
          )}

          {/* Project Images */}
          {project.images && project.images.length > 0 && (
            <ProjectGallery images={project.images} title={project.title} />
          )}

          {/* Outcome */}
          {project.outcome && (
            <section>
              <h2 className="text-2xl font-medium mb-8">Outcome</h2>
              <div className="grid md:grid-cols-[2fr,3fr] gap-16">
                <p className="text-dark-600 dark:text-gray-400">
                  {project.outcome}
                </p>
              </div>
            </section>
          )}

          {/* Testimonial */}
          {project.testimonial && (
            <section className="border-t border-dark-200 dark:border-gray-800 pt-16">
              <blockquote className=" gap-16">
                <div>
                  <p className="text-xl font-medium mb-6">
                    &quot;{project.testimonial.quote}&quot;
                  </p>
                  <div className="flex items-center space-x-4">
                    {project.testimonial.image && (
                      <Image
                        src={
                          project.testimonial.image?.thumbnails?.large?.url ||
                          project.coverImage?.url
                        }
                        alt={project.testimonial.author}
                        className="w-12 h-12 rounded-full"
                        width={48}
                        height={48}
                        placeholder="blur"
                        blurDataURL={
                          project.testimonial.image?.thumbnails?.small?.url
                        }
                        loading="lazy"
                      />
                    )}
                    <div>
                      <p className="font-medium">
                        {project.testimonial.author}
                      </p>
                      <p className="text-sm text-dark-500 dark:text-gray-400">
                        {project.testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              </blockquote>
            </section>
          )}
        </div>
        {/* Call to Action */}
        <section className="border-t border-dark-200 dark:border-gray-800 pt-16">
          <div className="grid md:grid-cols-[2fr,3fr] gap-16 items-center">
            <div>
              <h2 className="text-2xl font-medium mb-4">Start a Project</h2>
              <p className="text-dark-600 dark:text-gray-400 mb-8">
                Let&apos;s discuss how we can help you achieve your goals with
                our services.
              </p>
              <Link
                prefetch={true}
                href="/contact"
                className="button inline-flex"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
