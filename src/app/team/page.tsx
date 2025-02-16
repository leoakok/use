import { getTeam } from "@/lib/data";
import TeamList, { TeamSkeleton } from "./TeamList";
import { Suspense } from "react";
import { Metadata } from "next";
import PageComponent from "@/components/PageComponent";
import Section from "@/components/Section";
export const revalidate = 86400; // Revalidate every 24 hours

export async function generateMetadata(): Promise<Metadata> {
  const team = await getTeam();
  const teamCount = team.length;
  const roles = [...new Set(team.map((member) => member.role))];

  const title = "Our Team | Design Agency";
  const description = `Meet our team of ${teamCount} designers and developers specializing in ${roles.join(
    ", "
  )}. Together, we create meaningful digital experiences through minimalist design.`;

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
    keywords: [
      ...roles,
      "team",
      "design agency",
      "minimalist design",
      "digital experiences",
    ],
  };
}

export default function Team() {
  return (
    <PageComponent
      title="Our Team"
      description="A collective of designers and developers dedicated to creating
          meaningful digital experiences through minimalist design."
    >
      <Suspense fallback={<TeamSkeleton />}>
        <TeamListWrapper />
      </Suspense>

      {/* Values Section */}
      <Section title="Our Values">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-lg font-medium mb-4">Less, but better</h3>
            <p className="text-dark-600 dark:text-gray-400">
              We believe in the power of reduction and focus on what truly
              matters in every project we undertake.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Form follows function</h3>
            <p className="text-dark-600 dark:text-gray-400">
              Every design decision is driven by purpose and functionality,
              creating meaningful user experiences.
            </p>
          </div>
        </div>
      </Section>

      {/* Join Us Section */}
      <Section
        title="Join Our Team"
        description="We're always looking for talented individuals who share our passion for minimalist design and meaningful digital experiences."
        link="/careers"
        linkText="View Open Positions"
      />
    </PageComponent>
  );
}

async function TeamListWrapper() {
  const team = await getTeam();
  return <TeamList team={team} />;
}
