"use client";

import Image from "next/image";
import { TeamMember } from "@/lib/data";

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
      {team.map((member) => (
        <article key={member.id} className="group space-y-6">
          <div className="aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src={member.photo?.thumbnails?.large?.url || member.photo?.url}
              alt={member.name}
              className="w-full h-full object-cover"
              width={800}
              height={600}
              placeholder="blur"
              blurDataURL={member.photo?.thumbnails?.small?.url}
              loading="lazy"
            />
          </div>
          <div>
            {/* <div className="flex items-baseline justify-between mb-4">
              <span className="text-sm text-dark-500">0{member.order}</span>
            </div> */}
            <h2 className="text-2xl font-medium mb-2">{member.name}</h2>
            <p className="text-sm text-dark-500 dark:text-gray-400 mb-4">
              {member.role}
            </p>
            <p className="text-dark-600 dark:text-gray-400">{member.bio}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export { TeamSkeleton };
