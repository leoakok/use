import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
interface SectionProps {
  children?: React.ReactNode;
  title?: string;
  description?: string;
  link?: string;
  linkText?: string;
  className?: string;
}

export default function Section({
  children,
  title,
  description,
  link,
  linkText,
  className = "",
}: SectionProps) {
  return (
    <section
      className={`mt-32 border-t border-dark-200 dark:border-gray-800 pt-16 ${className}`}
    >
      {title && (
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 space-y-8">
          <div>
            {title && <h2 className="text-2xl font-medium mb-4">{title}</h2>}
            {description && (
              <p className="text-dark-600 dark:text-gray-400 max-w-lg">
                {description}
              </p>
            )}
          </div>
          {link && (
            <Link
              prefetch={true}
              href={link}
              className="group inline-flex items-center text-sm hover:text-dark-900 dark:hover:text-white transition-colors"
            >
              <span className="mr-2">{linkText}</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      )}

      {children && children}
    </section>
  );
}
