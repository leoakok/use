import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import type { ForwardRefExoticComponent, SVGProps, RefAttributes } from "react";
interface DropdownItem {
  title: string;
  description: string;
  href: string;
  icon?: ForwardRefExoticComponent<
    Omit<SVGProps<SVGSVGElement>, "ref"> & {
      title?: string | undefined;
      titleId?: string | undefined;
    } & RefAttributes<SVGSVGElement>
  >;
}

interface DropdownSection {
  title: string;
  items: DropdownItem[];
}

interface ComplexDropdownProps {
  isOpen: boolean;
  sections: DropdownSection[];
  featuredTitle?: string;
  featuredDescription?: string;
  featuredLink?: string;
  featuredImage?: string;
  onClose: () => void;
}

export function ComplexDropdown({
  isOpen,
  sections,
  featuredTitle,
  featuredDescription,
  featuredLink,
  onClose,
}: ComplexDropdownProps) {
  /*   if (!isOpen) return null;
   */
  return (
    <>
      {/* Backdrop */}
      <div
        /*         className="fixed inset-0 bg-background-light/50 dark:bg-background-dark/50 backdrop-blur-sm z-40"
         */ onClick={onClose}
      />

      {/* Dropdown Panel */}
      {/*       <div className="absolute top-full w-max left-0 right-0 bg-background-light dark:bg-background-dark rounded-lg border-dark-200 shadow-2xl dark:shadow-dark-400 shadow-black/10 z-50">
       */}
      {/* <div className="absolute top-full left-0 transform translate-x-0 md:left-1/2 md:-translate-x-1/2 max-w-full w-screen md:w-[300px] mx-auto bg-background-light dark:bg-background-dark border border-dark-200 dark:border-gray-800 shadow-subtle z-50"> */}
      <div
        className={`fixed left-0 right-0 w-max mx-auto bg-background-light dark:bg-background-dark border rounded-lg border-dark-200 dark:border-gray-800 shadow-subtle z-50
    transition-all duration-300 ease-in-out
    ${
      isOpen
        ? "opacity-100 translate-y-0"
        : "opacity-0 translate-y-1 pointer-events-none"
    }
  `}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto py-8">
            {/* Main Content */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
              {sections.map((section) => (
                <div key={section.title}>
                  <h3 className="text-sm font-medium text-dark-500 dark:text-gray-400 mb-6">
                    {section.title}
                  </h3>
                  <div className="space-y-4">
                    {section.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={onClose}
                          className="group flex items-start gap-4 p-2 -m-2 rounded-lg hover:bg-dark-50 dark:hover:bg-dark-100 transition-colors"
                        >
                          {Icon && (
                            <div className="flex-shrink-0 mt-1">
                              <Icon className="w-5 h-5 text-dark-500 dark:text-gray-400 group-hover:text-dark-900 dark:group-hover:text-white transition-colors" />
                            </div>
                          )}
                          <div>
                            <h4 className="font-medium text-dark-900 dark:text-white mb-1">
                              {item.title}
                            </h4>
                            <p className="text-sm text-dark-500 dark:text-gray-400">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Featured Section - Minimal Version */}
            {featuredTitle && featuredDescription && featuredLink && (
              <div className="mt-8 pt-8 border-t border-dark-200 dark:border-gray-800">
                <Link
                  href={featuredLink}
                  onClick={onClose}
                  className="group flex items-center justify-between"
                >
                  <div className="max-w-lg">
                    <h3 className="text-lg font-medium text-dark-900 dark:text-white mb-1">
                      {featuredTitle}
                    </h3>
                    <p className="text-sm text-dark-500 dark:text-gray-400">
                      {featuredDescription}
                    </p>
                  </div>
                  <ArrowRightIcon className="w-5 h-5 text-dark-500 dark:text-gray-400 group-hover:text-dark-900 dark:group-hover:text-white transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
