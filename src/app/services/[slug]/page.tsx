import { getServiceBySlugFromAirtable } from "@/lib/airtable";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { Metadata } from "next";
import { SchemaOrg } from "@/components/SchemaOrg";
import { Breadcrumb } from "@/components/Breadcrumb";

export const revalidate = 86400;

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;

  const service = await getServiceBySlugFromAirtable(params.slug);

  if (!service) {
    notFound();
  }

  return {
    title: `${service.title} | Services`,
    description: service.description,
    openGraph: {
      title: `${service.title} | Services`,
      description: service.description,
      type: "website",
      images: [
        {
          url:
            service.coverImage?.thumbnails?.large?.url ||
            service.coverImage?.url,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Services`,
      description: service.description,
      images: [
        service.coverImage?.thumbnails?.large?.url || service.coverImage?.url,
      ],
    },
  };
}

export default async function ServicePage(props: Props) {
  const params = await props.params;
  const service = await getServiceBySlugFromAirtable(params.slug);
  if (!service) return null;

  // Generate service schema
  const serviceSchema = {
    "@type": "Service" as const,
    name: service.title,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: "UseEfficiently",
      image: `${process.env.NEXT_PUBLIC_BASE_URL}/images/logo.png`,
    },
    image:
      service.coverImage?.thumbnails?.large?.url || service.coverImage?.url,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
    },
    serviceType: service.title,
    areaServed: {
      "@type": "Place",
      name: "Worldwide",
    },
  };

  // Generate FAQ schema if service has features
  const faqSchema =
    service.features?.length > 0
      ? {
          "@type": "FAQPage" as const,
          mainEntity: service.features.map((feature, index) => ({
            "@type": "Question" as const,
            name: `What does ${service.title} include?`,
            acceptedAnswer: {
              "@type": "Answer" as const,
              text: feature,
            },
            position: index + 1,
          })),
        }
      : null;

  return (
    <>
      <SchemaOrg data={serviceSchema} />
      {faqSchema && <SchemaOrg data={faqSchema} />}
      <Breadcrumb />
      {/* Back Link */}
      <Link
        prefetch={true}
        href="/services"
        className="inline-flex items-center space-x-2 text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white mb-16"
      >
        <ArrowLeftIcon className="w-4 h-4" />
        <span>Back to Services</span>
      </Link>

      {/* Service Header */}
      <header className="grid md:grid-cols-[2fr,3fr] gap-16 mb-24">
        <div className="space-y-6">
          <div className="w-16 h-16 rounded-lg overflow-hidden bg-dark-100 dark:bg-dark-100">
            <Image
              src={service.icon?.thumbnails?.large?.url || service.icon?.url}
              alt={service.title}
              className="w-full h-full object-cover"
              width={64}
              height={64}
              placeholder="blur"
              blurDataURL={service.icon?.thumbnails?.small?.url}
              priority
            />
          </div>
          <div>
            <h1 className="text-3xl font-medium mb-4">{service.title}</h1>
            <p className="text-dark-600 dark:text-gray-400">
              {service.description}
            </p>
          </div>
        </div>

        <div className="aspect-[4/3] rounded-lg overflow-hidden">
          <Image
            src={
              service.coverImage?.thumbnails?.large?.url ||
              service.coverImage?.url
            }
            alt={service.title}
            className="w-full h-full object-cover"
            width={800}
            height={600}
            placeholder="blur"
            blurDataURL={service.coverImage?.thumbnails?.small?.url}
            priority
          />
        </div>
      </header>

      {/* Service Content */}
      <div className="space-y-24">
        {/* Long Description */}
        <section>
          <h2 className="text-2xl font-medium mb-8">Overview</h2>
          <div className="grid md:grid-cols-[2fr,3fr] gap-16">
            <div className="prose prose-lg dark:prose-invert">
              {service.longDescription}
            </div>
          </div>
        </section>

        {/* Features */}
        <section>
          <h2 className="text-2xl font-medium mb-8">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {service.features.map((feature, index) => (
              <div
                key={index}
                className="p-8 rounded-lg bg-dark-50 dark:bg-dark-100 border border-dark-200 dark:border-gray-800"
              >
                <p className="text-lg">{feature}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="border-t border-dark-200 dark:border-gray-800 pt-16">
          <div className="grid md:grid-cols-[2fr,3fr] gap-16 items-center">
            <div>
              <h2 className="text-2xl font-medium mb-4">Start a Project</h2>
              <p className="text-dark-600 dark:text-gray-400 mb-8">
                Let&apos;s discuss how we can help you achieve your goals with
                our {service.title.toLowerCase()} services.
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
      </div>
    </>
  );
}
