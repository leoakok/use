"use client";

import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { CalendarEmbed } from "./CalendarEmbed";
import { EventType } from "@/lib/cal";
import { useState } from "react";

interface ScheduleMeetingProps {
  eventTypes: EventType[];
}

export default function ScheduleMeetingClient({ eventTypes }: ScheduleMeetingProps) {
  const [selectedEventType, setSelectedEventType] = useState(eventTypes[0]?.slug || "30min");
  const calendarEventType = "useefficiently/" + selectedEventType;

  return (
    <div className="grid md:grid-cols-[2fr,3fr] gap-16 items-start">
      <div>
        <header className="mb-12">
          <h1 className="text-3xl font-medium mb-6">
            Let&apos;s Work Together
          </h1>
          <p className="text-dark-600 dark:text-gray-400">
            Ready to create something meaningful? Contact us to discuss your
            project and explore how we can help bring your vision to life.
          </p>
        </header>
        
        {eventTypes.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-medium mb-4">
              Available Meeting Types
            </h2>
            <div className="space-y-4">
              {eventTypes.map((eventType) => (
                <button
                  key={eventType.id}
                  onClick={() => setSelectedEventType(eventType.slug)}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                    selectedEventType === eventType.slug
                      ? "border-accent-blue bg-accent-blue/5"
                      : "border-dark-200 dark:border-gray-800 hover:border-accent-blue/50"
                  }`}
                >
                  <h3 className="font-medium mb-1">{eventType.title}</h3>
                  <p className="text-sm text-dark-600 dark:text-gray-400 mb-2">
                    {eventType.description}
                  </p>
                  <p className="text-sm text-dark-500">
                    Duration: {eventType.length} minutes
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-accent-green flex items-center justify-center flex-shrink-0">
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-medium mb-1">Free Initial Consultation</h3>
              <p className="text-sm text-dark-600 dark:text-gray-400">
                No commitment required. Let&apos;s discuss your needs and see
                if we&apos;re a good fit.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-accent-purple flex items-center justify-center flex-shrink-0">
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
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-medium mb-1">Flexible Scheduling</h3>
              <p className="text-sm text-dark-600 dark:text-gray-400">
                Choose a time that works best for you. All times are adjusted
                to your local timezone.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-accent-pink flex items-center justify-center flex-shrink-0">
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
                  d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-medium mb-1">Personalized Discussion</h3>
              <p className="text-sm text-dark-600 dark:text-gray-400">
                Get expert advice tailored to your specific project needs and
                goals.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-dark-200 dark:border-gray-800">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-dark-500 dark:text-gray-400 mb-1">
                Email
              </p>
              <p className="font-medium">hello@useefficiently.com</p>
            </div>
            <div>
              <p className="text-sm text-dark-500 dark:text-gray-400 mb-1">
                Phone
              </p>
              <p className="font-medium">+1 (555) 123-4567</p>
            </div>
            <div>
              <p className="text-sm text-dark-500 dark:text-gray-400 mb-1">
                Location
              </p>
              <p className="font-medium">San Francisco, CA</p>
            </div>
          </div>

          <div className="mt-8">
            <Link
              prefetch={true}
              href="/contact"
              className="button w-full justify-center"
            >
              <span>Send Message</span>
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </div>

      <div className="sticky top-32">
        <CalendarEmbed eventTypeSlug={calendarEventType} />
      </div>
    </div>
  );
} 