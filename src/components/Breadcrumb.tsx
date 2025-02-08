"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRightIcon, HomeIcon } from "@heroicons/react/24/outline";
import { SchemaOrg } from "./SchemaOrg";

export function Breadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  // Generate breadcrumb items
  const breadcrumbs = segments.map((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join("/")}`;
    const label = segment.charAt(0).toUpperCase() + segment.slice(1);
    return { href, label };
  });

  // Generate schema data
  const schemaData = {
    "@type": "BreadcrumbList" as const,
    itemListElement: [
      {
        "@type": "ListItem" as const,
        position: 1,
        item: {
          "@id": "/",
          name: "Home",
        },
      },
      ...breadcrumbs.map((item, index) => ({
        "@type": "ListItem" as const,
        position: index + 2,
        item: {
          "@id": item.href,
          name: item.label,
        },
      })),
    ],
  };

  if (segments.length === 0) return null;

  return (
    <>
      <SchemaOrg data={schemaData} />
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex items-center space-x-2 text-sm">
          <li>
            <Link
              href="/"
              className="text-dark-500 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white transition-colors"
            >
              <HomeIcon className="w-4 h-4" />
              <span className="sr-only">Home</span>
            </Link>
          </li>
          {breadcrumbs.map((item, index) => (
            <li key={item.href} className="flex items-center">
              <ChevronRightIcon className="w-4 h-4 text-dark-300 dark:text-gray-600" />
              {index === breadcrumbs.length - 1 ? (
                <span className="ml-2 text-dark-900 dark:text-white font-medium">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="ml-2 text-dark-500 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
