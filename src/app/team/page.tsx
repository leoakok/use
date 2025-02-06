import { getTeam } from "@/lib/data";
import TeamList, { TeamSkeleton } from "./TeamList";
import { Suspense } from "react";
import { Metadata } from "next";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export const revalidate = 3600; // Revalidate every hour

export async function generateMetadata(): Promise<Metadata> {
  const team = await getTeam();
  const teamCount = team.length;
  const roles = [...new Set(team.map(member => member.role))];

  const title = "Our Team | Design Agency";
  const description = `Meet our team of ${teamCount} designers and developers specializing in ${roles.join(", ")}. Together, we create meaningful digital experiences through minimalist design.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-team.jpg`,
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
      images: [`${process.env.NEXT_PUBLIC_BASE_URL}/images/og-team.jpg`],
    },
    keywords: [...roles, 'team', 'design agency', 'minimalist design', 'digital experiences'],
  };
}

export default async function Team() {
  return (
    <>
      <header className="mb-24">
        <h1 className="text-3xl font-medium mb-6">Our Team</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-lg">
          A collective of designers and developers dedicated to creating
          meaningful digital experiences through minimalist design.
        </p>
      </header>

      <Suspense fallback={<TeamSkeleton />}>
        <TeamListWrapper />
      </Suspense>

      {/* Values Section */}
      <section className="mt-32 border-t border-gray-200 dark:border-gray-800 pt-16">
        <h2 className="text-2xl font-medium mb-12">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-lg font-medium mb-4">Less, but better</h3>
            <p className="text-gray-600 dark:text-gray-400">
              We believe in the power of reduction and focus on what truly
              matters in every project we undertake.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Form follows function</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Every design decision is driven by purpose and functionality,
              creating meaningful user experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className="mt-32 border-t border-gray-200 dark:border-gray-800 pt-16">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <h2 className="text-2xl font-medium mb-4">Join Our Team</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-lg">
              We're always looking for talented individuals who share our passion for 
              minimalist design and meaningful digital experiences.
            </p>
          </div>
          <Link
            prefetch={true}
            href="/careers"
            className="group inline-flex items-center text-sm hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <span className="mr-2">View Open Positions</span>
            <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
}

async function TeamListWrapper() {
  const team = await getTeam();
  return <TeamList team={team} />;
}
