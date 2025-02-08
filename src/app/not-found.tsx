import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

export default function NotFound() {
  const helpfulLinks = [
    { href: '/portfolio', label: 'View Our Work' },
    { href: '/services', label: 'Our Services' },
    { href: '/blog', label: 'Read Our Blog' },
    { href: '/contact', label: 'Contact Us' },
  ];

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl font-medium mb-4">Page Not Found</h1>
      <p className="text-dark-600 dark:text-gray-400 mb-8 max-w-md">
        We couldn&apos;t find the page you&apos;re looking for. It might have been moved,
        deleted, or never existed.
      </p>

      {/* Helpful Navigation */}
      <div className="mb-12">
        <h2 className="text-lg font-medium mb-4">You might find these helpful:</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {helpfulLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch={true}
              className="p-4 border border-dark-200 dark:border-gray-800 rounded-lg hover:border-dark-300 dark:hover:border-gray-700 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Back to Home */}
      <Link
        href="/"
        prefetch={true}
        className="inline-flex items-center text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white"
      >
        <ArrowLeftIcon className="w-4 h-4 mr-2" />
        <span>Back to Home</span>
      </Link>
    </div>
  );
} 