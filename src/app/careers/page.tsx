import { Metadata } from "next";
import { Suspense } from "react";
import { getCareers } from "@/lib/airtable";
import CareerList, { CareerSkeleton } from "./CareerList";
import { EnvelopeIcon, CalendarIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export const revalidate = 86400; // Revalidate every 24 hours

export async function generateMetadata(): Promise<Metadata> {
  const careers = await getCareers();
  const openPositions = careers.length;
  const types = [...new Set(careers.map((career) => career.type))];

  const title = "Careers | Join Our Team";
  const description = openPositions > 0
    ? `Join our team! We have ${openPositions} open positions across ${types.join(", ")}. Help us create meaningful digital experiences through minimalist design.`
    : "Join our team! Help us create meaningful digital experiences through minimalist design. Check our open positions or get in touch to discuss opportunities.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-careers.jpg`,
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

async function CareerListWrapper() {
  const careers = await getCareers();
  return <CareerList careers={careers} />;
}

export default function Careers() {
  return (
    <>
      <header className="mb-24">
        <h1 className="text-3xl font-medium mb-6">Join Our Team</h1>
        <p className="text-dark-600 dark:text-gray-400 max-w-lg">
          We&apos;re looking for passionate individuals who share our commitment to
          creating meaningful digital experiences through minimalist design.
        </p>
      </header>

      <section className="mb-32">
        <h2 className="text-2xl font-medium mb-16">Open Positions</h2>
        <Suspense fallback={<CareerSkeleton />}>
          <CareerListWrapper />
        </Suspense>
      </section>

      {/* Quick Contact */}
      <section className="mb-32 p-8 rounded-lg bg-dark-50 dark:bg-dark-100 border border-dark-200 dark:border-gray-800">
        <h2 className="text-2xl font-medium mb-6">Quick Contact</h2>
        <p className="text-dark-600 dark:text-gray-400 mb-8">
          Don&apos;t see a position that matches your skills? We&apos;re always interested in meeting talented individuals.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-8">
          <a 
            href="mailto:career@useefficiently.com"
            className="inline-flex items-center gap-2 hover:opacity-70 transition-opacity"
          >
            <EnvelopeIcon className="w-5 h-5" />
            <span>careers@useefficiently.com</span>
          </a>
          
          <Link
            prefetch={true}
            href="/schedule-meeting/career"
            className="inline-flex items-center gap-2 hover:opacity-70 transition-opacity"
          >
            <CalendarIcon className="w-5 h-5" />
            <span>Schedule a 15-minute call</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Values Section */}
      <section className="mt-32 border-t border-dark-200 dark:border-gray-800 pt-16">
        <h2 className="text-2xl font-medium mb-12">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div>
            <h3 className="text-lg font-medium mb-4">Less, but better</h3>
            <p className="text-dark-600 dark:text-gray-400">
              We believe in the power of reduction and focus on what truly matters.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Innovation with purpose</h3>
            <p className="text-dark-600 dark:text-gray-400">
              We push boundaries while staying true to fundamental design principles.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Continuous learning</h3>
            <p className="text-dark-600 dark:text-gray-400">
              We foster an environment of growth and knowledge sharing.
            </p>
          </div>
        </div>
      </section>
    </>
  );
} 