import { getServicesFromAirtable } from "@/lib/airtable";
import { Metadata } from "next";
import { Suspense } from "react";
import ServicesList, { ServicesSkeleton } from "./ServicesList";
import PageComponent from "@/components/PageComponent";
import Section from "@/components/Section";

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
    <PageComponent
      title="Services"
      description="We believe in Dieter Rams's principle that good design is as little design as possible. Our services focus on what truly matters for your digital success."
    >
      <Suspense fallback={<ServicesSkeleton />}>
        <ServicesListWrapper />
      </Suspense>

      {/* Principles Section */}
      <Section title="Our Design Principles">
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
      </Section>
    </PageComponent>
  );
}
