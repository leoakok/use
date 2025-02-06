import { getProjectsFromAirtable } from "@/lib/airtable";
import PortfolioList, { PortfolioSkeleton } from "./PortfolioList";
import { Suspense } from "react";
import { Metadata } from "next";

export const revalidate = 86400; // Revalidate every 24 hours

export async function generateMetadata(): Promise<Metadata> {
  const projects = await getProjectsFromAirtable();
  if (!projects) return {
    title: "Design Portfolio | Minimalist Digital Experiences",
    description: "Explore our portfolio of minimalist digital experiences.",
  };

  const projectCount = projects.length;
  const categories = [...new Set(projects.map(project => project.category))];
  const featuredProject = projects.find(p => p.featured);

  const title = "Design Portfolio | Minimalist Digital Experiences";
  const description = `Explore ${projectCount} projects across ${categories.join(", ")}, featuring our latest work "${featuredProject?.title}". See how we create impactful digital experiences through minimalist design.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          // Use the featured project's image as the OG image if available
          url: featuredProject?.coverImage 
            ? (typeof featuredProject.coverImage === "string" 
                ? featuredProject.coverImage 
                : featuredProject.coverImage?.thumbnails?.full?.url || featuredProject.coverImage?.url)
            : `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-portfolio.jpg`,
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
      images: [featuredProject?.coverImage 
        ? (typeof featuredProject.coverImage === "string" 
            ? featuredProject.coverImage 
            : featuredProject.coverImage?.thumbnails?.full?.url || featuredProject.coverImage?.url)
        : `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-portfolio.jpg`],
    },
  };
}

export default async function Portfolio() {
  const projects = await getProjectsFromAirtable();
  if (!projects) return null;

  const categories = [...new Set(projects.map(project => project.category))];

  return (
    <>
      <header className="mb-24">
        <h1 className="text-3xl font-medium mb-6">Design Portfolio</h1>
        <p className="text-dark-600 dark:text-gray-400 max-w-lg">
          Showcasing our expertise in {categories.join(", ")}. 
          See how we apply minimalist design principles to create impactful digital experiences.
        </p>
      </header>

      <Suspense fallback={<PortfolioSkeleton />}>
        <PortfolioListWrapper />
      </Suspense>
    </>
  );
}

async function PortfolioListWrapper() {
  const projects = await getProjectsFromAirtable();
  if (!projects) return null;
  return <PortfolioList projects={projects} />;
}
