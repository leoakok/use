import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
export function Header({
  title,
  description,
  link,
  linkText,
}: {
  title: string;
  description: string;
  link?: string;
  linkText?: string;
}) {
  return (
    <header className="mb-24">
      <h1 className="text-3xl font-medium mb-6">{title}</h1>
      <p className="text-dark-600 dark:text-gray-400 max-w-lg">{description}</p>
      {link && (
        <Link
          prefetch={true}
          href="/contact"
          className="group inline-flex items-center mt-8"
        >
          <span className="mr-2">{linkText}</span>
          <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </header>
  );
}
