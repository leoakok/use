import { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const revalidate = 86400; // Revalidate every 24 hours

export async function generateMetadata(): Promise<Metadata> {
  const title = "Contact Us | Design Agency";
  const description = "Let's discuss your project and explore how we can create something meaningful together. Get in touch with our team of designers and developers.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-contact.jpg`,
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
      images: [`${process.env.NEXT_PUBLIC_BASE_URL}/images/og-contact.jpg`],
    },
    keywords: ['contact', 'design agency', 'project inquiry', 'consultation'],
  };
}

const contactInfo = [
  {
    label: "Email",
    value: "hello@agency.com",
    color: "bg-accent-blue",
  },
  {
    label: "Phone",
    value: "+1 (555) 123-4567",
    color: "bg-accent-green",
  },
  {
    label: "Location",
    value: "San Francisco, CA",
    color: "bg-accent-purple",
  },
  {
    label: "Hours",
    value: "Mon-Fri, 9am-6pm PST",
    color: "bg-accent-yellow",
  },
];

export default function Contact() {
  return (
    <>
      <div className="grid md:grid-cols-[2fr,3fr] gap-16">
        {/* Contact Info */}
        <div className="space-y-16">
          <div>
            <h1 className="text-3xl font-medium mb-6">Contact</h1>
            <p className="text-dark-600 dark:text-gray-400">
              Let&apos;s discuss your project and explore how we can create something
              meaningful together.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {contactInfo.map((info) => (
              <div key={info.label} className="space-y-2">
                <div className={`${info.color} h-1 w-8`} />
                <p className="text-sm text-dark-500 dark:text-gray-400">
                  {info.label}
                </p>
                <p className="font-medium">{info.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <ContactForm />
      </div>
    </>
  );
}
