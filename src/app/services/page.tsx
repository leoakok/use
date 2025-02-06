import { getServicesFromAirtable } from "@/lib/airtable";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Metadata } from "next";

export const revalidate = 3600; // Revalidate every hour

export async function generateMetadata(): Promise<Metadata> {
  const services = await getServicesFromAirtable();

  const title = "Services | Design Agency";
  const description =
    "Our design services follow Dieter Rams' principles: less, but better. We create digital experiences that are innovative, useful, and built to last.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-services.jpg`,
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
    },
  };
}

export default async function Services() {
  const services = await getServicesFromAirtable();

  return (
    <>
      <header className="mb-24">
        <h1 className="text-3xl font-medium mb-6">Services</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-lg">
          We believe in Dieter Rams' principle that good design is as little
          design as possible. Our services focus on what truly matters for your
          digital success.
        </p>
      </header>

      <div className="grid gap-16">
        {services.map((service, index) => (
          <Link
            prefetch={true}
            key={service.id}
            href={`/services/${service.slug}`}
            className="group"
          >
            <article className="grid md:grid-cols-[1fr,2fr] gap-16 items-start">
              <div className="space-y-6">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-900">
                  <Image
                    src={
                      service.icon
                        ? service.icon?.url
                        : "https://placehold.co/64x64"
                    }
                    alt={service.title}
                    className="w-full h-full object-cover"
                    width={64}
                    height={64}
                    placeholder="blur"
                    blurDataURL={
                      service.icon
                        ? service.icon?.thumbnails?.small?.url
                        : "https://placehold.co/64x64"
                    }
                    priority={index < 2}
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-medium mb-2">{service.title}</h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {service.description}
                  </p>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                    <span className="mr-2">Learn More</span>
                    <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-900">
                {service.coverImage && (
                  <Image
                    src={service.coverImage?.url}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    width={800}
                    height={600}
                    placeholder="blur"
                    blurDataURL={service.coverImage?.thumbnails?.small?.url}
                    loading={index < 2 ? "eager" : "lazy"}
                  />
                )}
              </div>
            </article>
          </Link>
        ))}
      </div>

      {/* Principles Section */}
      <section className="mt-32 border-t border-gray-200 dark:border-gray-800 pt-16">
        <h2 className="text-2xl font-medium mb-12">Our Design Principles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div>
            <h3 className="text-lg font-medium mb-4">Innovative</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Good design is innovative. We create solutions that push
              boundaries while remaining focused on user needs.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Useful</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Good design makes a product useful. We prioritize functionality
              and user experience in every project.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Long-lasting</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Good design is long-lasting. We create timeless solutions that
              avoid trendy gimmicks.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
