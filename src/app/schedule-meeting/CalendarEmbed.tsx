"use client";

import Cal from "@calcom/embed-react";

interface CalendarEmbedProps {
  eventTypeSlug: string;
}

export function CalendarEmbed({ eventTypeSlug }: CalendarEmbedProps) {
  return (
    <div className="relative rounded-lg border border-dark-200 dark:border-gray-800 overflow-hidden">
      <Cal
        calLink={eventTypeSlug}
        style={{ width: "100%", height: "100%", overflow: "hidden" }}
        config={{
          layout: "month_view",
        }}
      />
    </div>
  );
}
