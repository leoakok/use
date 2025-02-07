'use client';

import { notFound } from 'next/navigation';
import { useParams } from 'next/navigation';
import Cal from '@calcom/embed-react';

export default function MeetingPage() {
  const params = useParams();
  const slug = params?.slug as string;

  if (!slug) {
    notFound();
  }

  return (
    <>
      <header className="mb-12">
        <h1 className="text-3xl font-medium mb-6">Schedule a Meeting</h1>
        <p className="text-dark-600 dark:text-gray-400">
          Choose a time that works best for you. The calendar will automatically adjust to your timezone.
        </p>
      </header>

      <div className="relative min-h-[700px] rounded-lg border border-dark-200 dark:border-gray-800 overflow-hidden">
        <Cal
          calLink={`useefficiently/${slug}`}
          style={{ width: '100%', height: '100%', overflow: 'hidden' }}
          config={{
            layout: "month_view",
          }}
        />
      </div>
    </>
  );
} 