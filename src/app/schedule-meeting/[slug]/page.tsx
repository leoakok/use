"use client";

import { notFound } from "next/navigation";
import { useParams } from "next/navigation";
import Cal from "@calcom/embed-react";
import PageComponent from "@/components/PageComponent";
export default function MeetingPage() {
  const params = useParams();
  const slug = params?.slug as string;

  if (!slug) {
    notFound();
  }

  return (
    <PageComponent
      title="Schedule a Meeting"
      description="Choose a time that works best for you. The calendar will automatically adjust to your timezone."
    >
      <div className="relative rounded-lg border border-dark-200 dark:border-gray-800 overflow-hidden">
        <Cal
          calLink={`useefficiently/${slug}`}
          style={{ width: "100%", height: "100%", overflow: "hidden" }}
          config={{
            layout: "month_view",
          }}
        />
      </div>
    </PageComponent>
  );
}
