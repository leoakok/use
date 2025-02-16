import type { Metadata } from "next";
import { Header } from "@/components/Header";
import Section from "@/components/Section";
export const revalidate = 86400; // Revalidate every 24 hours

export const metadata: Metadata = {
  title: "About Us | Digital Design Agency",
  description:
    "Learn about our mission to create meaningful digital experiences through minimalist design principles.",
  openGraph: {
    title: "About Us | Design Agency",
    description:
      "We are a design agency guided by Dieter Rams' principles. Our mission is to create digital experiences that are innovative, useful, and environmentally friendly.",
    type: "website",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-about.jpg`,
        width: 1200,
        height: 630,
        alt: "About Us",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Design Agency",
    description:
      "We are a design agency guided by Dieter Rams' principles. Our mission is to create digital experiences that are innovative, useful, and environmentally friendly.",
  },
} as const;

const principles = [
  {
    number: "01",
    title: "Good design is innovative",
    description:
      "We push boundaries while maintaining focus on solving real problems.",
  },
  {
    number: "02",
    title: "Good design makes a product useful",
    description:
      "We prioritize functionality and user experience in every project.",
  },
  {
    number: "03",
    title: "Good design is aesthetic",
    description:
      "We create beautiful solutions that enhance the user experience.",
  },
  {
    number: "04",
    title: "Good design makes a product understandable",
    description: "We design intuitive interfaces that explain themselves.",
  },
  {
    number: "05",
    title: "Good design is unobtrusive",
    description:
      "Our designs serve their purpose without unnecessary decoration.",
  },
  {
    number: "06",
    title: "Good design is honest",
    description: "We create transparent solutions that never mislead users.",
  },
  {
    number: "07",
    title: "Good design is long-lasting",
    description: "We avoid trendy gimmicks in favor of timeless solutions.",
  },
  {
    number: "08",
    title: "Good design is thorough down to the last detail",
    description: "We pay attention to every aspect of the user experience.",
  },
  {
    number: "09",
    title: "Good design is environmentally friendly",
    description:
      "We create sustainable digital solutions that minimize resource usage.",
  },
  {
    number: "10",
    title: "Good design is as little design as possible",
    description:
      "We focus on the essential aspects, removing the non-essential.",
  },
];

export default function About() {
  return (
    <>
      <Header
        title="About Us"
        description="We are a design agency guided by Dieter Rams' principles of good design. 
              Our mission is to create digital experiences that are innovative, useful, 
              and environmentally friendly."
        link="/contact"
        linkText="Work with us"
      />

      {/* Mission Section */}
      <Section>
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-2xl font-medium mb-6">Our Mission</h2>
            <p className="text-dark-600 dark:text-gray-400">
              To create digital experiences that embody the principles of good
              design: clarity, honesty, and sustainability. We believe that less
              is more, and that the best design solutions are those that solve
              problems without creating new ones.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-medium mb-6">Our Vision</h2>
            <p className="text-dark-600 dark:text-gray-400">
              A digital world where every interface is intuitive, every
              interaction is meaningful, and every design decision serves a
              purpose. We envision technology that enhances human life without
              complicating it.
            </p>
          </div>
        </div>
      </Section>

      {/* Principles Section */}
      <Section>
        <h2 className="text-2xl font-medium mb-16">Our Design Principles</h2>
        <div className="grid md:grid-cols-2 gap-16">
          {principles.map((principle) => (
            <div key={principle.number} className="space-y-4">
              <div className="text-sm text-dark-500 dark:text-gray-400">
                {principle.number}
              </div>
              <h3 className="text-lg font-medium">{principle.title}</h3>
              <p className="text-dark-600 dark:text-gray-400">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Values Section */}
      <Section>
        <h2 className="text-2xl font-medium mb-16">Our Values</h2>
        <div className="grid md:grid-cols-3 gap-16">
          <div>
            <h3 className="text-lg font-medium mb-4">Simplicity</h3>
            <p className="text-dark-600 dark:text-gray-400">
              We believe in the power of reduction. Every element must serve a
              purpose.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Sustainability</h3>
            <p className="text-dark-600 dark:text-gray-400">
              Our designs consider their environmental impact and long-term
              viability.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Innovation</h3>
            <p className="text-dark-600 dark:text-gray-400">
              We push boundaries while staying true to fundamental design
              principles.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
