"use client";

import { Fragment, useState } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ForwardRefExoticComponent, SVGProps, RefAttributes } from 'react';

interface DropdownItem {
  title: string;
  description: string;
  href: string;
  icon?: ForwardRefExoticComponent<Omit<SVGProps<SVGSVGElement>, "ref"> & {
    title?: string | undefined;
    titleId?: string | undefined;
  } & RefAttributes<SVGSVGElement>>;
}

interface DropdownSection {
  title: string;
  items: DropdownItem[];
}

interface DropdownContent {
  sections: DropdownSection[];
  featured: {
    title: string;
    description: string;
    link: string;
    image: string;
  };
}

interface NavigationItem {
  name: string;
  href: string;
  icon?: ForwardRefExoticComponent<Omit<SVGProps<SVGSVGElement>, "ref"> & {
    title?: string | undefined;
    titleId?: string | undefined;
  } & RefAttributes<SVGSVGElement>>;
  dropdownContent?: DropdownContent;
}

interface MobileMenuProps {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  navigation: NavigationItem[];
}

export function MobileMenu({ isOpen, setIsOpen, navigation }: MobileMenuProps) {
  const pathname = usePathname()
  const [expandedItems, setExpandedItems] = useState<string[]>([])

  const toggleExpanded = (name: string) => {
    setExpandedItems(prev => 
      prev.includes(name) 
        ? prev.filter(item => item !== name)
        : [...prev, name]
    )
  }

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={setIsOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0">
          <div className="flex min-h-full">
            <Transition.Child
              as={Fragment}
              enter="transform transition ease-in-out duration-200"
              enterFrom="translate-y-full"
              enterTo="translate-y-0"
              leave="transform transition ease-in-out duration-200"
              leaveFrom="translate-y-0"
              leaveTo="translate-y-full"
            >
              <Dialog.Panel className="fixed inset-x-0 bottom-0 w-full">
                <div className="bg-white dark:bg-dark-100 border-t border-dark-200 dark:border-gray-800">
                  <div className="max-w-4xl mx-auto px-8">
                    <div className="py-8 grid gap-6">
                      {navigation.map((item) => (
                        <div key={item.name}>
                          {item.dropdownContent ? (
                            <div>
                              <button
                                onClick={() => toggleExpanded(item.name)}
                                className={`flex items-center justify-between w-full text-lg ${
                                  pathname.startsWith(item.href)
                                    ? 'text-text-light dark:text-text-dark'
                                    : 'text-dark-500 dark:text-gray-400'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  {item.icon && <item.icon className="w-5 h-5" />}
                                  {item.name}
                                </div>
                                <ChevronDownIcon 
                                  className={`w-5 h-5 transition-transform ${
                                    expandedItems.includes(item.name) ? 'rotate-180' : ''
                                  }`} 
                                />
                              </button>
                              {expandedItems.includes(item.name) && (
                                <div className="mt-4 ml-4 space-y-6">
                                  {item.dropdownContent.sections.map((section) => (
                                    <div key={section.title}>
                                      <h3 className="text-sm font-medium text-dark-500 dark:text-gray-400 mb-3">
                                        {section.title}
                                      </h3>
                                      <div className="grid gap-4">
                                        {section.items.map((dropdownItem) => (
                                          <Link
                                            key={dropdownItem.title}
                                            prefetch={true}
                                            href={dropdownItem.href}
                                            className={`flex items-center gap-3 ${
                                              pathname === dropdownItem.href
                                                ? 'text-text-light dark:text-text-dark'
                                                : 'text-dark-500 dark:text-gray-400'
                                            }`}
                                            onClick={() => setIsOpen(false)}
                                          >
                                            {dropdownItem.icon && (
                                              <dropdownItem.icon className="w-5 h-5" />
                                            )}
                                            <div>
                                              <div className="text-base font-medium">
                                                {dropdownItem.title}
                                              </div>
                                              <p className="text-sm text-dark-500 dark:text-gray-400">
                                                {dropdownItem.description}
                                              </p>
                                            </div>
                                          </Link>
                                        ))}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          ) : (
                            <Link
                              prefetch={true}
                              href={item.href}
                              className={`flex items-center gap-3 text-lg ${
                                pathname === item.href
                                  ? 'text-text-light dark:text-text-dark'
                                  : 'text-dark-500 dark:text-gray-400'
                              }`}
                              onClick={() => setIsOpen(false)}
                            >
                              {item.icon && <item.icon className="w-5 h-5" />}
                              {item.name}
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="py-8 border-t border-dark-200 dark:border-gray-800 flex justify-end">
                      <button
                        type="button"
                        className="text-sm text-dark-500 dark:text-gray-400"
                        onClick={() => setIsOpen(false)}
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  )
} 