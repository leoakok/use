"use client";

import { Fragment } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface MobileMenuProps {
  isOpen: boolean
  setIsOpen: (value: boolean) => void
  navigation: Array<{ name: string; href: string }>
}

export function MobileMenu({ isOpen, setIsOpen, navigation }: MobileMenuProps) {
  const pathname = usePathname()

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
                <div className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
                  <div className="max-w-4xl mx-auto px-8">
                    <div className="py-8 grid gap-6">
                      {navigation.map((item) => (
                        <Link
            prefetch={true}
                          key={item.name}
                          href={item.href}
                          className={`text-lg ${
                            pathname === item.href
                              ? 'text-text-light dark:text-text-dark'
                              : 'text-gray-500 dark:text-gray-400'
                          }`}
                          onClick={() => setIsOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                    <div className="py-8 border-t border-gray-200 dark:border-gray-800 flex justify-end">
                      <button
                        type="button"
                        className="text-sm text-gray-500 dark:text-gray-400"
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