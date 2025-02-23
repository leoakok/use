"use client";

import Image from "next/image";
import Link from "next/link";
import { Company } from "@/lib/types";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

interface CompanyListProps {
  companies: Company[];
}

export default function CompanyList({ companies }: CompanyListProps) {
  return (
    <div className="grid lg:grid-cols-2 gap-x-8 gap-y-6">
      {companies.map((company) => (
        <Link
          prefetch={true}
          key={company.id}
          href={company.slug ? `/portfolio/${company.slug}` : company.url}
          target={company.slug ? "_self" : "_blank"}
          rel="noopener noreferrer"
          className="group flex h-12"
        >
          <div className="w-12 h-full relative flex-shrink-0">
            <Image
              src={company.logo[0]?.thumbnails?.large?.url || company.logo[0]?.url}
              alt={company.name}
              className="w-full h-full object-contain"
              width={800}
              height={600}
              loading="lazy"
            />
          </div>
          <div className="ml-6 border-b border-dark-200 dark:border-gray-800 w-full flex items-center justify-between">
            <span className="text-base pr-3">{company.name}</span>
            <div className="flex items-center text-sm text-dark-500 dark:text-gray-400 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity whitespace-nowrap">
              <span className="mr-2">View Work</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1 flex-shrink-0" />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
