"use client";

import { Career } from "@/lib/airtable";
import Link from "next/link";

interface CareerListProps {
  careers: Career[];
}

export function CareerSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-dark-200 dark:border-gray-800">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-dark-50 dark:bg-dark-100 border-b border-dark-200 dark:border-gray-800">
            <th scope="col" className="py-4 px-4 sm:px-6 font-medium">
              Position
            </th>
            <th
              scope="col"
              className="py-4 px-4 sm:px-6 font-medium hidden sm:table-cell"
            >
              Type
            </th>
            <th
              scope="col"
              className="py-4 px-4 sm:px-6 font-medium hidden sm:table-cell"
            >
              Location
            </th>
            <th
              scope="col"
              className="py-4 px-4 sm:px-6 font-medium text-right"
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-dark-200 dark:divide-dark-800">
          {[...Array(3)].map((_, i) => (
            <tr key={i} className="animate-pulse">
              <td className="py-4 px-4 sm:px-6 max-w-full">
                <div className="h-5 w-48 bg-dark-100 dark:bg-dark-800 rounded mb-2" />
                <div className="h-4 w-full bg-dark-100 dark:bg-dark-800 rounded mt-1" />
                <div className="sm:hidden h-4 w-32 bg-dark-100 dark:bg-dark-800 rounded mt-2" />
              </td>
              <td className="py-4 px-4 sm:px-6 hidden sm:table-cell w-24">
                <div className="h-4 bg-dark-100 dark:bg-dark-800 rounded" />
              </td>
              <td className="py-4 px-4 sm:px-6 hidden sm:table-cell w-24">
                <div className="h-4 bg-dark-100 dark:bg-dark-800 rounded" />
              </td>
              <td className="py-4 px-4 sm:px-6 text-right w-12">
                <div className="h-4 bg-dark-100 dark:bg-dark-800 rounded ml-auto" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CareerList({ careers }: CareerListProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-dark-200 dark:border-gray-800">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-dark-50 dark:bg-dark-100 border-b border-dark-200 dark:border-gray-800">
            <th scope="col" className="py-4 px-4 sm:px-6 font-medium">
              Position
            </th>
            <th
              scope="col"
              className="py-4 px-4 sm:px-6 font-medium hidden sm:table-cell"
            >
              Type
            </th>
            <th
              scope="col"
              className="py-4 px-4 sm:px-6 font-medium hidden sm:table-cell"
            >
              Location
            </th>
            <th
              scope="col"
              className="py-4 px-4 sm:px-6 font-medium text-right"
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-dark-200 dark:divide-dark-800">
          {careers.map((position) => (
            <tr
              key={position.id}
              className="hover:bg-dark-50 dark:hover:bg-dark-100 transition-colors"
            >
              <td className="py-4 px-4 sm:px-6">
                <div className="font-medium">{position.title}</div>
                <div className="text-sm text-dark-500 dark:text-gray-400 mt-1 line-clamp-2">
                  {position.description}
                </div>
                <div className="sm:hidden text-sm text-dark-500 dark:text-gray-400 mt-2 whitespace-nowrap">
                  {position.type} • {position.location}
                </div>
              </td>
              <td className="py-4 px-4 sm:px-6 text-sm text-dark-500 dark:text-gray-400 hidden sm:table-cell whitespace-nowrap">
                {position.type}
              </td>
              <td className="py-4 px-4 sm:px-6 text-sm text-dark-500 dark:text-gray-400 hidden sm:table-cell">
                {position.location}
              </td>
              <td className="py-4 px-4 sm:px-6 text-right">
                <Link
                  prefetch={true}
                  href={`/careers/${position.id}/apply`}
                  className="text-sm text-dark-900 dark:text-white hover:opacity-70 transition-opacity"
                >
                  Apply
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
