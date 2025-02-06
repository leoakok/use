import { getServicesFromAirtable } from "@/lib/airtable";
import { Metadata } from "next";
import { Suspense } from "react";
import ServicesList, { ServicesSkeleton } from "./ServicesList";

export const revalidate = 86400; // Revalidate every 24 hours

export async function generateMetadata(): Promise<Metadata> {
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

async function ServicesListWrapper() {
  const services = await getServicesFromAirtable();
  return <ServicesList services={services} />;
}

export default async function Services() {
  return (
    <>
      <header className="mb-24">
        <h1 className="text-3xl font-medium mb-6">Services</h1>
        <p className="text-dark-600 dark:text-gray-400 max-w-lg">
          We believe in Dieter Rams&apos;s principle that good design is as little
          design as possible. Our services focus on what truly matters for your
          digital success.
        </p>
      </header>

      <Suspense fallback={<ServicesSkeleton />}>
        <ServicesListWrapper />
      </Suspense>

      {/* Principles Section */}
      <section className="mt-32 border-t border-dark-200 dark:border-dark-800 pt-16">
        <h2 className="text-2xl font-medium mb-12">Our Design Principles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div>
            <h3 className="text-lg font-medium mb-4">Innovative</h3>
            <p className="text-dark-600 dark:text-gray-400">
              Good design is innovative. We create solutions that push
              boundaries while remaining focused on user needs.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Useful</h3>
            <p className="text-dark-600 dark:text-gray-400">
              Good design makes a product useful. We prioritize functionality
              and user experience in every project.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Long-lasting</h3>
            <p className="text-dark-600 dark:text-gray-400">
              Good design is long-lasting. We create timeless solutions that
              avoid trendy gimmicks.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
