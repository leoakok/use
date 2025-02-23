"use client";

import { Card } from "@/components/Card";
import { TeamMember } from "@/lib/types";

interface TeamListProps {
  team: TeamMember[];
}

function TeamSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
      {[...Array(4)].map((_, i) => (
        <div key={i}>
          <div className="aspect-[4/3] bg-dark-100 dark:bg-dark-800 rounded-lg animate-pulse" />
          <div className="mt-6 space-y-4">
            <div className="h-8 bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
            <div className="h-4 bg-dark-100 dark:bg-dark-800 rounded w-2/3 animate-pulse" />
            <div className="space-y-3">
              <div className="h-4 bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
              <div className="h-4 bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function TeamList({ team }: TeamListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
      {team.map((member, index) => (
        <Card
          key={index}
          index={index}
          link={member.linkedin}
          linkText="View LinkedIn"
          title={member.name}
          description={member.bio}
          details={[member.role]}
          detailsClassName="text-sm text-dark-500 dark:text-gray-400 mb-4"
          descriptionClassName="text-dark-600 dark:text-gray-400 "
          //line-clamp-2
          image={member.photo[0]}
          imageWidth={800}
          imageHeight={600}
          titleClassName="text-2xl font-medium mb-2"
          articleClassName="space-y-6"
          imageClassName="bg-dark-100 dark:bg-dark-100 flex-shrink-0 object-cover aspect-[4/3] rounded-lg overflow-hidden"
        />
      ))}
    </div>
  );
}

export { TeamSkeleton };
