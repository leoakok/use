import { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { CalendarIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us | Get in Touch",
  description:
    "Have a project in mind? Get in touch with our team to discuss how we can help bring your vision to life.",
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
    value: "Toronto, ON, Canada",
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
    description: "25-minute introductory call to discuss your project needs",
    duration: "25 min",
  } /* ,
  {
    slug: "consultation",
    title: "Design Consultation",
    description: "60-minute in-depth discussion about your system design requirements",
    duration: "60 min",
  }, */,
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
          {/* <div className="space-y-16">
        <div>
          <h1 className="text-3xl font-medium mb-6">Contact</h1>
          <p className="text-dark-600 dark:text-gray-400 max-w-2xl">
            Let&apos;s discuss your project and explore how we can create
            something meaningful together.
          </p>
        </div> */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-8">
            {contactInfo.map((info) => (
              <div key={info.label} className="inline-block">
                <p className="text-sm text-dark-500 dark:text-gray-400">
                  {info.label}
                </p>
                <p className="font-medium">{info.value}</p>
              </div>
            ))}
          </div>

          {/* Meeting Scheduling Options */}
          <div className="pt-8 border-t border-dark-200 dark:border-gray-800">
            <div className="flex items-center gap-3 mb-6">
              <CalendarIcon className="w-6 h-6" />
              <h2 className="text-lg font-medium">Schedule a Meeting</h2>
            </div>
            {/* <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6 p-8 rounded-lg border border-dark-200 dark:border-gray-800 hover:border-dark-300 dark:hover:border-gray-700 transition-colors">
            <p className="text-dark-600 dark:text-gray-400">
              Book a quick discovery call to discuss your needs in real-time
            </p> */}
            <div className="space-y-4">
              {meetingTypes.map((type) => (
                <Link
                  key={type.slug}
                  href={`/schedule-meeting/${type.slug}`}
                  className="group block p-4 rounded-lg border border-dark-200 dark:border-gray-800 hover:bg-dark-50 dark:hover:bg-dark-100 transition-colors"
                  /*                   className="group flex items-center justify-between p-4 rounded-lg bg-dark-50 dark:bg-dark-100 hover:bg-dark-100 dark:hover:bg-dark-200 transition-colors"
                   */
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">{type.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-dark-500 dark:text-gray-400">
                      <span>{type.duration}</span>
                      {/*                       <ArrowRightIcon className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                       */}{" "}
                    </div>
                  </div>
                  <p className="text-sm text-dark-500 dark:text-gray-400">
                    {type.description}
                  </p>
                </Link>
              ))}
            </div>
            {/* <p className="text-sm text-dark-500 dark:text-gray-400">
                      {type.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-dark-500 dark:text-gray-400">
                    <span>{type.duration}</span>
                    <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-6 p-8 rounded-lg border border-dark-200 dark:border-gray-800 hover:border-dark-300 dark:hover:border-gray-700 transition-colors">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <h2 className="text-lg font-medium">Send a Message</h2>
            </div>
            <p className="text-dark-600 dark:text-gray-400">
              Share detailed information about your project through our form
            </p>
            <ContactForm />
          </div>
        </div>

        <div className="pt-8 border-t border-dark-200 dark:border-gray-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info) => (
              <div key={info.label} className="inline-block">
                <p className="text-sm text-dark-500 dark:text-gray-400">
                  {info.label}
                </p>
                <p className="font-medium">{info.value}</p>
              </div>
            ))} */}
          </div>
        </div>

        {/* Contact Form */}
        <div className="space-y-4  p-4 rounded-lg border border-dark-200 dark:border-gray-800 hover:bg-dark-50 dark:hover:bg-dark-100 transition-colors">
          <div className="flex items-center gap-3">
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            <h2 className="text-lg font-medium">Send a Message</h2>
          </div>
          <p className="text-dark-600 dark:text-gray-400">
            Share detailed information about your project through our form
          </p>
          <ContactForm />
        </div>
      </div>
    </>
  );
}
