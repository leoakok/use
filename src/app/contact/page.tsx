import { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ArrowRightIcon, CalendarIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
/* import { defaultViewport } from '@/lib/viewport';
 */
export const revalidate = 86400; // Revalidate every 24 hours

/* export const viewport = defaultViewport;
 */
export const metadata: Metadata = {
  title: "Contact Us | Get in Touch",
  description: "Have a project in mind? Get in touch with our team to discuss how we can help bring your vision to life.",
  openGraph: {
    title: "Contact Us | Design Agency",
    description:
      "Let's discuss your project and explore how we can create something meaningful together. Get in touch with our team of designers and developers.",
    type: "website",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_BASE_URL}/images/og-contact.jpg`,
        width: 1200,
        height: 630,
        alt: "Contact Us | Design Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Design Agency",
    description:
      "Let's discuss your project and explore how we can create something meaningful together. Get in touch with our team of designers and developers.",
    images: [`${process.env.NEXT_PUBLIC_BASE_URL}/images/og-contact.jpg`],
  },
  keywords: ["contact", "design agency", "project inquiry", "consultation"],
} as const;

const contactInfo = [
  {
    label: "Email",
    value: "hello@useefficiently.com",
  },
  {
    label: "Phone",
    value: "+1 (555) 123-4567",
  },
  {
    label: "Location",
    value: "Toronto, ON",
  },
  {
    label: "Hours",
    value: "Mon-Fri, 9am-6pm PST",
  },
];

const meetingTypes = [
  {
    slug: "discovery",
    title: "Discovery Call",
    description: "30-minute introductory call to discuss your project needs",
    duration: "30 min",
  },
  {
    slug: "consultation",
    title: "Design Consultation",
    description: "60-minute in-depth discussion about your design requirements",
    duration: "60 min",
  },
];

export default function Contact() {
  return (
    <>
      <div className="grid md:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div className="space-y-16">
          <div>
            <h1 className="text-3xl font-medium mb-6">Contact</h1>
            <p className="text-dark-600 dark:text-gray-400">
              Let&apos;s discuss your project and explore how we can create
              something meaningful together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {contactInfo.map((info) => (
              <div key={info.label} className="space-y-2">
                <p className="text-sm text-dark-500 dark:text-gray-400">
                  {info.label}
                </p>
                <p className="font-medium">{info.value}</p>
              </div>
            ))}
          </div>

          {/* Meeting Scheduling Options */}
          <div className="pt-8 border-t border-dark-200 dark:border-gray-800">
            <h2 className="text-lg font-medium mb-6">Schedule a Meeting</h2>
            <div className="space-y-4">
              {meetingTypes.map((type) => (
                <Link
                  key={type.slug}
                  href={`/schedule-meeting/${type.slug}`}
                  className="group block p-4 rounded-lg border border-dark-200 dark:border-gray-800 hover:bg-dark-50 dark:hover:bg-dark-100 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">{type.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-dark-500 dark:text-gray-400">
                      <CalendarIcon className="w-4 h-4" />
                      <span>{type.duration}</span>
                      <ArrowRightIcon className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <p className="text-sm text-dark-500 dark:text-gray-400">
                    {type.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <ContactForm />
      </div>
    </>
  );
}
