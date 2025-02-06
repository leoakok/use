"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bars3Icon } from "@heroicons/react/24/outline";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";

const navigation = [
  { name: "Home", href: "/" },
  {
    name: "Services",
    href: "/services",
    dropdownItems: [
      { name: "Design", href: "/services/design" },
      { name: "Development", href: "/services/development" },
      { name: "Strategy", href: "/services/strategy" },
    ],
  },
  {
    name: "Company",
    href: "/about",
    dropdownItems: [
      { name: "About", href: "/about" },
      { name: "Team", href: "/team" },
      { name: "Careers", href: "/careers" },
    ],
  },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm border-b border-dark-200 dark:border-dark-800">
        <div className="md:container mx-auto">
          <div className="h-16 px-4 md:px-8 flex items-center justify-between max-w-5xl mx-auto">
            <Link prefetch={true} href="/" className="text-lg font-medium">
              <div className="relative text-nowrap">
                <span
                  className={`inline-block transition-[opacity,transform] duration-500 ${
                    scrolled
                      ? "translate-y-[-100%] opacity-0"
                      : "translate-y-0 opacity-100"
                  }`}
                >
                  UseEfficiently
                </span>
                <span
                  className={`absolute top-0 left-0 transition-[opacity,transform] duration-500 ${
                    scrolled
                      ? "translate-y-0 opacity-100"
                      : "translate-y-[100%] opacity-0"
                  }`}
                >
                  use technology efficiently
                </span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center space-x-8">
              {navigation.map((item) => (
                <div
                  key={item.name}
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    prefetch={true}
                    href={item.href}
                    className={`${
                      pathname === item.href
                        ? "text-text-light dark:text-text-dark"
                        : "text-dark-500 dark:text-gray-400 hover:text-text-light dark:hover:text-text-dark"
                    } transition-colors duration-200 py-2`}
                  >
                    {item.name}
                  </Link>

                  {item.dropdownItems && activeDropdown === item.name && (
                    <div className="absolute left-0 mt-1 w-48 py-2 bg-white dark:bg-dark-100 rounded-lg shadow-elevated border border-dark-200 dark:border-dark-800">
                      {item.dropdownItems.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.name}
                          prefetch={true}
                          href={dropdownItem.href}
                          className={`block px-4 py-2 text-sm ${
                            pathname === dropdownItem.href
                              ? "text-text-light dark:text-text-dark bg-dark-50 dark:bg-dark-800"
                              : "text-dark-500 dark:text-gray-400 hover:text-text-light dark:hover:text-text-dark hover:bg-dark-50 dark:hover:bg-dark-800"
                          } transition-colors duration-200`}
                        >
                          {dropdownItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <button
                type="button"
                className="md:hidden -mr-2 p-2 text-dark-500"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        setIsOpen={setIsMobileMenuOpen}
        navigation={navigation}
      />
    </>
  );
}
