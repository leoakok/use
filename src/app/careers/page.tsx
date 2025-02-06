import { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

export const revalidate = 3600; // Revalidate every hour

export async function generateMetadata(): Promise<Metadata> {
  const title = "Careers | Design Agency";
  const description = "Join our team of designers and developers dedicated to creating meaningful digital experiences through minimalist design principles.";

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

const positions = [
  {
    id: 1,
    title: "Senior Product Designer",
    type: "Full-time",
    location: "Remote",
    description: "Lead design projects and mentor junior designers in creating meaningful digital experiences.",
    requirements: [
      "8+ years of product design experience",
      "Strong portfolio demonstrating minimalist design principles",
      "Experience with design systems and component libraries",
      "Excellent communication and mentorship skills",
    ],
  },
  {
    id: 2,
    title: "Frontend Developer",
    type: "Full-time",
    location: "Remote",
    description: "Build modern web applications with a focus on performance and accessibility.",
    requirements: [
      "5+ years of frontend development experience",
      "Expert knowledge of React and Next.js",
      "Strong understanding of web performance and optimization",
      "Experience with TypeScript and modern CSS",
    ],
  },
  {
    id: 3,
    title: "Design Researcher",
    type: "Full-time",
    location: "Hybrid",
    description: "Conduct user research to inform design decisions and validate solutions.",
    requirements: [
      "5+ years of UX research experience",
      "Experience with both qualitative and quantitative research methods",
      "Strong analytical and problem-solving skills",
      "Excellent presentation and storytelling abilities",
    ],
  },
];

const benefits = [
  {
    title: "Work Environment",
    items: [
      "Remote-first culture",
      "Flexible working hours",
      "Latest equipment and tools",
      "Regular team retreats",
    ],
  },
  {
    title: "Health & Wellness",
    items: [
      "Comprehensive health insurance",
      "Mental health support",
      "Fitness allowance",
      "Ergonomic home office setup",
    ],
  },
  {
    title: "Growth",
    items: [
      "Professional development budget",
      "Conference attendance",
      "Mentorship program",
      "Internal workshops",
    ],
  },
];

export default function Careers() {
  return (
    <>
      <header className="mb-24">
        <h1 className="text-3xl font-medium mb-6">Careers</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-lg">
          Join our team of designers and developers dedicated to creating meaningful 
          digital experiences through minimalist design principles.
        </p>
      </header>

      {/* Open Positions */}
      <section className="mb-32">
        <h2 className="text-2xl font-medium mb-16">Open Positions</h2>
        <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                <th scope="col" className="py-4 px-4 sm:px-6 font-medium">
                  Position
                </th>
                <th
                  scope="col"
                  className="py-4 px-4 sm:px-6 font-medium hidden sm:table-cell"
                >
                  Type
                </th>
                <th
                  scope="col"
                  className="py-4 px-4 sm:px-6 font-medium hidden sm:table-cell"
                >
                  Location
                </th>
                <th
                  scope="col"
                  className="py-4 px-4 sm:px-6 font-medium text-right"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {positions.map((position) => (
                <tr key={position.id} className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                  <td className="py-4 px-4 sm:px-6">
                    <div className="font-medium">{position.title}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                      {position.description}
                    </div>
                    <div className="sm:hidden text-sm text-gray-500 dark:text-gray-400 mt-2 whitespace-nowrap">
                      {position.type} • {position.location}
                    </div>
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-sm text-gray-500 dark:text-gray-400 hidden sm:table-cell whitespace-nowrap">
                    {position.type}
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-sm text-gray-500 dark:text-gray-400 hidden sm:table-cell">
                    {position.location}
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-right">
                    <Link
                      prefetch={true}
                      href={`/careers/${position.id}/apply`}
                      className="text-sm text-gray-900 dark:text-white hover:opacity-70 transition-opacity"
                    >
                      Apply
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-32 border-t border-gray-200 dark:border-gray-800">
        <h2 className="text-2xl font-medium mb-16">Benefits</h2>
        <div className="grid md:grid-cols-3 gap-16">
          {benefits.map((category) => (
            <div key={category.title}>
              <h3 className="text-lg font-medium mb-6">{category.title}</h3>
              <ul className="space-y-4">
                {category.items.map((item, index) => (
                  <li
                    key={index}
                    className="text-gray-600 dark:text-gray-400"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-32 border-t border-gray-200 dark:border-gray-800">
        <h2 className="text-2xl font-medium mb-16">Our Values</h2>
        <div className="grid md:grid-cols-3 gap-16">
          <div>
            <h3 className="text-lg font-medium mb-4">Less, but better</h3>
            <p className="text-gray-600 dark:text-gray-400">
              We believe in the power of reduction and focus on what truly matters.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Innovation with purpose</h3>
            <p className="text-gray-600 dark:text-gray-400">
              We push boundaries while staying true to fundamental design principles.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Continuous learning</h3>
            <p className="text-gray-600 dark:text-gray-400">
              We foster an environment of growth and knowledge sharing.
            </p>
          </div>
        </div>
      </section>
    </>
  );
} 