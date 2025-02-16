export interface EventType {
  id: number;
  title: string;
  slug: string;
  length: number;
  description: string;
  hidden: boolean;
}

export async function getEventTypes(): Promise<EventType[]> {
  try {
    const response = await globalThis.fetch(
      "https://api.cal.com/v2/event-types",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.CALCOM_API_KEY}`,
        },
        next: {
          revalidate: 3600,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch event types");
    }

    const data = await response.json();
    return (
      data.data.eventTypeGroups[0].eventTypes.filter(
        (eventType: EventType) => eventType.hidden !== true
      ) || []
    );
  } catch (error) {
    console.error("Error fetching event types:", error);
    return [];
  }
}
